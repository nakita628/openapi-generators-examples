import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PaginatedTaskEventTrackListSchema, TaskEventTrackSchema } from '../components'

const t = initTRPC.create()

export const taskEventTracksRouter = t.router({
  getTaskEventTracks: t.procedure
    .input(
      z.object({
        assignee: z.uuid().exactOptional(),
        assignee__in: z.string().exactOptional(),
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
        ordering: z.string().exactOptional(),
        page_size: z.int().exactOptional(),
        task: z.uuid().exactOptional(),
        task__in: z.string().exactOptional(),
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
        user: z.uuid().exactOptional(),
        user__in: z.string().exactOptional(),
      }),
    )
    .output(PaginatedTaskEventTrackListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTaskEventTracksId: t.procedure
    .input(z.object({ format: z.enum(['json', 'xlsx']).exactOptional(), id: z.uuid() }))
    .output(TaskEventTrackSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
