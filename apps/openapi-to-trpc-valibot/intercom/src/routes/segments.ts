import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SegmentListSchema, SegmentSchema } from '../components'

const t = initTRPC.create()

export const segmentsRouter = t.router({
  getSegments: t.procedure
    .input(v.partial(v.object({ include_count: v.boolean(), type: v.string() })))
    .output(SegmentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSegmentsSegmentId: t.procedure
    .input(v.object({ segment_id: v.string(), include_count: v.optional(v.boolean()) }))
    .output(SegmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
