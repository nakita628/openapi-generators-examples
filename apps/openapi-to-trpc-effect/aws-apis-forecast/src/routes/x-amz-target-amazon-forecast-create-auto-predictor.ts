import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateAutoPredictorRequestSchema, CreateAutoPredictorResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastCreateAutoPredictorRouter = t.router({
  postXAmzTargetAmazonForecastCreateAutoPredictor: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAutoPredictorRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateAutoPredictorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
