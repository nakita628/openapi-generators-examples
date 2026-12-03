import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  PaginatedTasksBackgroundImportListSchema,
  TasksBackgroundImportSchema,
  TasksBackgroundImportStateEnumSchema,
} from '../components'

const t = initTRPC.create()

export const taskImportRouter = t.router({
  getTaskImport: t.procedure
    .input(
      z.object({
        account: z.string().exactOptional(),
        completed_at__date: z.iso.date().exactOptional(),
        completed_at__date_or_isnull: z.iso.date().exactOptional(),
        completed_at__gt: z.string().exactOptional(),
        completed_at__gt_or_isnull: z.string().exactOptional(),
        completed_at__gte: z.string().exactOptional(),
        completed_at__gte_or_isnull: z.string().exactOptional(),
        completed_at__lt: z.string().exactOptional(),
        completed_at__lt_or_isnull: z.string().exactOptional(),
        completed_at__lte: z.string().exactOptional(),
        completed_at__lte_or_isnull: z.string().exactOptional(),
        created_at__date: z.iso.date().exactOptional(),
        created_at__date_or_isnull: z.iso.date().exactOptional(),
        created_at__gt: z.string().exactOptional(),
        created_at__gt_or_isnull: z.string().exactOptional(),
        created_at__gte: z.string().exactOptional(),
        created_at__gte_or_isnull: z.string().exactOptional(),
        created_at__lt: z.string().exactOptional(),
        created_at__lt_or_isnull: z.string().exactOptional(),
        created_at__lte: z.string().exactOptional(),
        created_at__lte_or_isnull: z.string().exactOptional(),
        cursor: z.int().exactOptional(),
        failed_at__date: z.iso.date().exactOptional(),
        failed_at__date_or_isnull: z.iso.date().exactOptional(),
        failed_at__gt: z.string().exactOptional(),
        failed_at__gt_or_isnull: z.string().exactOptional(),
        failed_at__gte: z.string().exactOptional(),
        failed_at__gte_or_isnull: z.string().exactOptional(),
        failed_at__lt: z.string().exactOptional(),
        failed_at__lt_or_isnull: z.string().exactOptional(),
        failed_at__lte: z.string().exactOptional(),
        failed_at__lte_or_isnull: z.string().exactOptional(),
        format: z.enum(['json', 'xlsx']).exactOptional(),
        page_size: z.int().exactOptional(),
        started_at__date: z.iso.date().exactOptional(),
        started_at__date_or_isnull: z.iso.date().exactOptional(),
        started_at__gt: z.string().exactOptional(),
        started_at__gt_or_isnull: z.string().exactOptional(),
        started_at__gte: z.string().exactOptional(),
        started_at__gte_or_isnull: z.string().exactOptional(),
        started_at__lt: z.string().exactOptional(),
        started_at__lt_or_isnull: z.string().exactOptional(),
        started_at__lte: z.string().exactOptional(),
        started_at__lte_or_isnull: z.string().exactOptional(),
        state: z.enum(['pending', 'started', 'completed', 'failed']).exactOptional(),
        updated_at__date: z.iso.date().exactOptional(),
        updated_at__date_or_isnull: z.iso.date().exactOptional(),
        updated_at__gt: z.string().exactOptional(),
        updated_at__gt_or_isnull: z.string().exactOptional(),
        updated_at__gte: z.string().exactOptional(),
        updated_at__gte_or_isnull: z.string().exactOptional(),
        updated_at__lt: z.string().exactOptional(),
        updated_at__lt_or_isnull: z.string().exactOptional(),
        updated_at__lte: z.string().exactOptional(),
        updated_at__lte_or_isnull: z.string().exactOptional(),
      }),
    )
    .output(PaginatedTasksBackgroundImportListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTaskImport: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xlsx']).exactOptional(),
        account: z.url(),
        assignees: z.array(z.url()).meta({ readOnly: true }),
        celery_task_id: z.string().max(50).nullable().exactOptional(),
        completed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        created_by: z.url().meta({ readOnly: true }),
        errors: z.record(z.string(), z.any()).exactOptional(),
        failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        id: z.uuid().meta({ readOnly: true }),
        mapping: z.url().nullable().exactOptional(),
        started_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        state: TasksBackgroundImportStateEnumSchema.meta({ readOnly: true }),
        tasks_created: z.array(z.url()).meta({ readOnly: true }),
        tasks_data: z.array(z.record(z.string(), z.any())).meta({ writeOnly: true }),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        url: z.url().meta({ readOnly: true }),
      }),
    )
    .output(TasksBackgroundImportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTaskImportId: t.procedure
    .input(z.object({ format: z.enum(['json', 'xlsx']).exactOptional(), id: z.uuid() }))
    .output(TasksBackgroundImportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
