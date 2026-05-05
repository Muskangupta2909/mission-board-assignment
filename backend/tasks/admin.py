from django.contrib import admin

from tasks.models import Label, Task, TaskAudit


@admin.register(Label)
class LabelAdmin(admin.ModelAdmin):
    search_fields = ["name"]


class TaskAuditInline(admin.StackedInline):
    model = TaskAudit


@admin.register(Task)
class TaskAdmin(admin.ModelAdmin):
    list_display = ["title", "status", "due_at", "sort_rank", "owner"]
    list_filter = ["status"]
    filter_horizontal = ["labels"]
    inlines = [TaskAuditInline]
