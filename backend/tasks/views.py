from datetime import datetime

from django.db import transaction
from rest_framework import status, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from tasks.models import Label, Task, TaskAudit
from tasks.serializers import LabelSerializer, TaskSerializer


class LabelViewSet(viewsets.ModelViewSet):
    queryset = Label.objects.all().order_by("name")
    serializer_class = LabelSerializer


class TaskViewSet(viewsets.ModelViewSet):
    serializer_class = TaskSerializer

    def get_queryset(self):
        qs = Task.objects.all().prefetch_related("labels")
        overdue_only = self.request.query_params.get("overdue_only")
        if overdue_only in ("1", "true", "yes"):
            now = datetime.now()
            qs = qs.filter(due_at__isnull=False, due_at__lt=now, status=Task.Status.OPEN)
        return qs

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)
        task = serializer.instance
        TaskAudit.objects.get_or_create(task=task)
        audit = task.audit
        audit.mutation_version += 1
        audit.save(update_fields=["mutation_version"])

    @action(detail=False, methods=["post"], url_path="reorder")
    def reorder(self, request):
        """Body: {"ordered_ids": [3, 1, 2]} — assigns sort_rank by index."""
        ids = request.data.get("ordered_ids")
        if not isinstance(ids, list) or not ids:
            return Response(
                {"detail": "ordered_ids must be a non-empty list"},
                status=status.HTTP_400_BAD_REQUEST,
            )
        tasks = {t.id: t for t in Task.objects.filter(id__in=ids)}
        missing = [pk for pk in ids if pk not in tasks]
        if missing:
            return Response({"detail": "unknown ids", "missing": missing}, status=status.HTTP_400_BAD_REQUEST)

        with transaction.atomic():
            for rank, pk in enumerate(ids):
                obj = tasks[pk]
                if obj.sort_rank != rank:
                    obj.sort_rank = rank
                    obj.save(update_fields=["sort_rank"])

        serializer = self.get_serializer(Task.objects.filter(id__in=ids).order_by("sort_rank"), many=True)
        return Response(serializer.data)
