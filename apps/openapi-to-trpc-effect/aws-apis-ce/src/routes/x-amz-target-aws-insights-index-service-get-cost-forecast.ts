import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetCostForecastRequestSchema, GetCostForecastResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceGetCostForecastRouter = t.router({
  postXAmzTargetAWSInsightsIndexServiceGetCostForecast: t.procedure
    .input(Schema.toStandardSchemaV1(GetCostForecastRequestSchema))
    .output(Schema.toStandardSchemaV1(GetCostForecastResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
