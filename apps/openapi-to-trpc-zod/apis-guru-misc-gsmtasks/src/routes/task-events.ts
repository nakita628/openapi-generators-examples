import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  PaginatedTaskEventSerializerV2ListSchema,
  TaskEventSerializerV2Schema,
} from '../components'

const t = initTRPC.create()

export const taskEventsRouter = t.router({
  getTaskEvents: t.procedure
    .input(
      z.object({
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
        event: z
          .enum([
            'create',
            'assign',
            'unassign',
            'reject',
            'accept',
            'unaccept',
            'transit',
            'activate',
            'complete',
            'fail',
            'cancel',
            'assignee_near',
            'assignee_away',
            'updated',
          ])
          .exactOptional(),
        event__in: z.string().exactOptional(),
        field: z.enum(['', 'state', 'assignee_proximity']).exactOptional(),
        format: z.enum(['json', 'xlsx']).exactOptional(),
        from_state: z
          .enum([
            'unassigned',
            'assigned',
            'accepted',
            'transit',
            'active',
            'completed',
            'failed',
            'cancelled',
            'away',
            'near',
          ])
          .exactOptional(),
        from_state__in: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page_size: z.int().exactOptional(),
        task: z.string().exactOptional(),
        task__account: z.string().exactOptional(),
        to_state: z
          .enum([
            'unassigned',
            'assigned',
            'accepted',
            'transit',
            'active',
            'completed',
            'failed',
            'cancelled',
            'away',
            'near',
          ])
          .exactOptional(),
        to_state__in: z.string().exactOptional(),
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
    .output(PaginatedTaskEventSerializerV2ListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTaskEventsId: t.procedure
    .input(z.object({ format: z.enum(['json', 'xlsx']).exactOptional(), id: z.uuid() }))
    .output(TaskEventSerializerV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
