import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetBatchPredictionInputSchema, GetBatchPredictionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonML20141212GetBatchPredictionRouter = t.router({
  postXAmzTargetAmazonML20141212GetBatchPrediction: t.procedure
    .input(Schema.toStandardSchemaV1(GetBatchPredictionInputSchema))
    .output(Schema.toStandardSchemaV1(GetBatchPredictionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
