import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteBatchPredictionInputSchema, DeleteBatchPredictionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonML20141212DeleteBatchPredictionRouter = t.router({
  postXAmzTargetAmazonML20141212DeleteBatchPrediction: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteBatchPredictionInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteBatchPredictionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
