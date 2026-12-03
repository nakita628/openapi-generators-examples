import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BatchDetectSentimentRequestSchema,
  BatchDetectSentimentResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127BatchDetectSentimentRouter = t.router({
  postXAmzTargetComprehend20171127BatchDetectSentiment: t.procedure
    .input(Schema.toStandardSchemaV1(BatchDetectSentimentRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchDetectSentimentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
