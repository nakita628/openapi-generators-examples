import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { WorkerTrackSchema } from '../components'

const t = initTRPC.create()

export const workerTracksRouter = t.router({
  getWorkerTracks: t.procedure
    .input(
      z.object({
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
        end_time__date: z.iso.date().exactOptional(),
        end_time__date_or_isnull: z.iso.date().exactOptional(),
        end_time__gt: z.string().exactOptional(),
        end_time__gt_or_isnull: z.string().exactOptional(),
        end_time__gte: z.string().exactOptional(),
        end_time__gte_or_isnull: z.string().exactOptional(),
        end_time__lt: z.string().exactOptional(),
        end_time__lt_or_isnull: z.string().exactOptional(),
        end_time__lte: z.string().exactOptional(),
        end_time__lte_or_isnull: z.string().exactOptional(),
        format: z.enum(['json', 'xlsx']).exactOptional(),
        start_time__date: z.iso.date().exactOptional(),
        start_time__date_or_isnull: z.iso.date().exactOptional(),
        start_time__gt: z.string().exactOptional(),
        start_time__gt_or_isnull: z.string().exactOptional(),
        start_time__gte: z.string().exactOptional(),
        start_time__gte_or_isnull: z.string().exactOptional(),
        start_time__lt: z.string().exactOptional(),
        start_time__lt_or_isnull: z.string().exactOptional(),
        start_time__lte: z.string().exactOptional(),
        start_time__lte_or_isnull: z.string().exactOptional(),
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
    .output(z.array(WorkerTrackSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
