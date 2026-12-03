import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateBatchPredictionInputSchema, CreateBatchPredictionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonML20141212CreateBatchPredictionRouter = t.router({
  postXAmzTargetAmazonML20141212CreateBatchPrediction: t.procedure
    .input(Schema.toStandardSchemaV1(CreateBatchPredictionInputSchema))
    .output(Schema.toStandardSchemaV1(CreateBatchPredictionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
