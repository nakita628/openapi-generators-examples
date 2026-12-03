import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateBatchPredictionInputSchema, UpdateBatchPredictionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonML20141212UpdateBatchPredictionRouter = t.router({
  postXAmzTargetAmazonML20141212UpdateBatchPrediction: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateBatchPredictionInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateBatchPredictionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
