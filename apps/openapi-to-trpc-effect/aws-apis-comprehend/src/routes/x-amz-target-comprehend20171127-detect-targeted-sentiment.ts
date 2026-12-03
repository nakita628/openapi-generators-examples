import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DetectTargetedSentimentRequestSchema,
  DetectTargetedSentimentResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127DetectTargetedSentimentRouter = t.router({
  postXAmzTargetComprehend20171127DetectTargetedSentiment: t.procedure
    .input(Schema.toStandardSchemaV1(DetectTargetedSentimentRequestSchema))
    .output(Schema.toStandardSchemaV1(DetectTargetedSentimentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
