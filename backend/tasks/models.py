from django.conf import settings
from django.db import models


class Label(models.Model):
    name = models.CharField(max_length=64, unique=True)

    def __str__(self):
        return self.name


class Task(models.Model):
    class Status(models.TextChoices):
        OPEN = "open", "Open"
        DONE = "done", "Done"

    title = models.CharField(max_length=200)
    status = models.CharField(
        max_length=16,
        choices=Status.choices,
        default=Status.OPEN,
    )
    due_at = models.DateTimeField(null=True, blank=True)
    sort_rank = models.PositiveIntegerField(default=0)
    owner = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="owned_tasks",
    )
    labels = models.ManyToManyField(Label, blank=True, related_name="tasks")

    class Meta:
        ordering = ["sort_rank", "id"]

    def __str__(self):
        return self.title


class TaskAudit(models.Model):
    """Mirrors business expectation that each persisted task change increments exactly once."""

    task = models.OneToOneField(Task, on_delete=models.CASCADE, related_name="audit")
    mutation_version = models.PositiveIntegerField(default=0)
