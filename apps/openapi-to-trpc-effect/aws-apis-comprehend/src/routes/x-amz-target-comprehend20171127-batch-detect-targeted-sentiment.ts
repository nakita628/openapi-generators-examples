import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BatchDetectTargetedSentimentRequestSchema,
  BatchDetectTargetedSentimentResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127BatchDetectTargetedSentimentRouter = t.router({
  postXAmzTargetComprehend20171127BatchDetectTargetedSentiment: t.procedure
    .input(Schema.toStandardSchemaV1(BatchDetectTargetedSentimentRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchDetectTargetedSentimentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
