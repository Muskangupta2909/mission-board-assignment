from django.db.models.signals import post_save
from django.dispatch import receiver

from tasks.models import Task, TaskAudit


@receiver(post_save, sender=Task)
def bump_audit_on_save(sender, instance, created, **kwargs):
    audit, _ = TaskAudit.objects.get_or_create(task=instance)
    audit.mutation_version += 1
    audit.save(update_fields=["mutation_version"])
