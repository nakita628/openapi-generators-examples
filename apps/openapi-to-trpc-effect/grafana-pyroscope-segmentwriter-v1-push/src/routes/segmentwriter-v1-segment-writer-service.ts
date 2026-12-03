import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SegmentwriterV1PushRequestSchema, SegmentwriterV1PushResponseSchema } from '../components'

const t = initTRPC.create()

export const segmentwriterV1SegmentWriterServiceRouter = t.router({
  postSegmentwriterV1SegmentWriterServicePush: t.procedure
    .input(Schema.toStandardSchemaV1(SegmentwriterV1PushRequestSchema))
    .output(Schema.toStandardSchemaV1(SegmentwriterV1PushResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
