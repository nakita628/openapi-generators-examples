import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DetectSentimentRequestSchema, DetectSentimentResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127DetectSentimentRouter = t.router({
  postXAmzTargetComprehend20171127DetectSentiment: t.procedure
    .input(Schema.toStandardSchemaV1(DetectSentimentRequestSchema))
    .output(Schema.toStandardSchemaV1(DetectSentimentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
