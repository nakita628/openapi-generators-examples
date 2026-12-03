import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreatePredictorRequestSchema, CreatePredictorResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastCreatePredictorRouter = t.router({
  postXAmzTargetAmazonForecastCreatePredictor: t.procedure
    .input(Schema.toStandardSchemaV1(CreatePredictorRequestSchema))
    .output(Schema.toStandardSchemaV1(CreatePredictorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
