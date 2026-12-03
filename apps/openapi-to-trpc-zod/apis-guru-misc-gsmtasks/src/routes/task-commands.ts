import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ActionEnumSchema,
  LocationSchema,
  PaginatedTaskCommandListSchema,
  TaskCommandSchema,
  TaskCommandStateEnumSchema,
  TaskCommandTaskDataSchema,
} from '../components'

const t = initTRPC.create()

export const taskCommandsRouter = t.router({
  getTaskCommands: t.procedure
    .input(
      z.object({
        accepted_at__date: z.iso.date().exactOptional(),
        accepted_at__date_or_isnull: z.iso.date().exactOptional(),
        accepted_at__gt: z.string().exactOptional(),
        accepted_at__gt_or_isnull: z.string().exactOptional(),
        accepted_at__gte: z.string().exactOptional(),
        accepted_at__gte_or_isnull: z.string().exactOptional(),
        accepted_at__lt: z.string().exactOptional(),
        accepted_at__lt_or_isnull: z.string().exactOptional(),
        accepted_at__lte: z.string().exactOptional(),
        accepted_at__lte_or_isnull: z.string().exactOptional(),
        action: z
          .enum([
            'update',
            'reassign',
            'assign',
            'accept',
            'unaccept',
            'reject',
            'unassign',
            'transit',
            'activate',
            'complete',
            'fail',
            'cancel',
            'assignee_near',
            'assignee_away',
          ])
          .exactOptional(),
        assignee: z.string().exactOptional(),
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
        format: z.enum(['json', 'xlsx']).exactOptional(),
        page_size: z.int().exactOptional(),
        rejected_at__date: z.iso.date().exactOptional(),
        rejected_at__date_or_isnull: z.iso.date().exactOptional(),
        rejected_at__gt: z.string().exactOptional(),
        rejected_at__gt_or_isnull: z.string().exactOptional(),
        rejected_at__gte: z.string().exactOptional(),
        rejected_at__gte_or_isnull: z.string().exactOptional(),
        rejected_at__lt: z.string().exactOptional(),
        rejected_at__lt_or_isnull: z.string().exactOptional(),
        rejected_at__lte: z.string().exactOptional(),
        rejected_at__lte_or_isnull: z.string().exactOptional(),
        state: z.enum(['pending', 'accepted', 'rejected']).exactOptional(),
        task: z.string().exactOptional(),
        task__account: z.string().exactOptional(),
        time: z.string().exactOptional(),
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
        user: z.string().exactOptional(),
      }),
    )
    .output(PaginatedTaskCommandListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTaskCommands: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xlsx']).exactOptional(),
        accepted_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        account: z.url().meta({ readOnly: true }),
        action: ActionEnumSchema,
        assignee: z.url().nullable().exactOptional(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        error_message: z.string().exactOptional(),
        external_id: z.string().max(100).nullable().exactOptional(),
        id: z.uuid().meta({ readOnly: true }),
        location: LocationSchema.nullable().exactOptional(),
        notes: z.string().meta({ description: 'Task command notes' }).exactOptional(),
        rejected_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        state: TaskCommandStateEnumSchema.exactOptional(),
        task: z.url(),
        task_data: TaskCommandTaskDataSchema.exactOptional(),
        time: z.iso.datetime({ offset: true }),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        url: z.url().meta({ readOnly: true }),
        user: z.url().meta({ readOnly: true }),
      }),
    )
    .output(TaskCommandSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTaskCommandsId: t.procedure
    .input(z.object({ format: z.enum(['json', 'xlsx']).exactOptional(), id: z.uuid() }))
    .output(TaskCommandSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTaskCommandsId: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xlsx']).exactOptional(),
        id: z.uuid(),
        accepted_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        account: z.url().meta({ readOnly: true }),
        action: ActionEnumSchema,
        assignee: z.url().nullable().exactOptional(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        error_message: z.string().exactOptional(),
        external_id: z.string().max(100).nullable().exactOptional(),
        location: LocationSchema.nullable().exactOptional(),
        notes: z.string().meta({ description: 'Task command notes' }).exactOptional(),
        rejected_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        state: TaskCommandStateEnumSchema.exactOptional(),
        task: z.url(),
        task_data: TaskCommandTaskDataSchema.exactOptional(),
        time: z.iso.datetime({ offset: true }),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        url: z.url().meta({ readOnly: true }),
        user: z.url().meta({ readOnly: true }),
      }),
    )
    .output(TaskCommandSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
