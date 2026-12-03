import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SegmentListSchema, SegmentSchema } from '../components'

const t = initTRPC.create()

export const segmentsRouter = t.router({
  getSegments: t.procedure
    .input(
      z.object({ include_count: z.boolean().exactOptional(), type: z.string().exactOptional() }),
    )
    .output(SegmentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSegmentsSegmentId: t.procedure
    .input(z.object({ segment_id: z.string(), include_count: z.boolean().exactOptional() }))
    .output(SegmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
