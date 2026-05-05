from rest_framework import serializers

from tasks.models import Label, Task


class LabelSerializer(serializers.ModelSerializer):
    class Meta:
        model = Label
        fields = ["id", "name"]


class TaskSerializer(serializers.ModelSerializer):
    labels = serializers.PrimaryKeyRelatedField(
        many=True,
        queryset=Label.objects.all(),
        required=False,
    )

    class Meta:
        model = Task
        fields = [
            "id",
            "title",
            "status",
            "due_at",
            "sort_rank",
            "owner",
            "labels",
        ]
        read_only_fields = ["owner"]
