import { initTRPC, TRPCError } from '@trpc/server'
import { SegmentwriterV1PushRequestSchema, SegmentwriterV1PushResponseSchema } from '../components'

const t = initTRPC.create()

export const segmentwriterV1SegmentWriterServiceRouter = t.router({
  postSegmentwriterV1SegmentWriterServicePush: t.procedure
    .input(SegmentwriterV1PushRequestSchema)
    .output(SegmentwriterV1PushResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
