import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetUsageForecastRequestSchema, GetUsageForecastResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceGetUsageForecastRouter = t.router({
  postXAmzTargetAWSInsightsIndexServiceGetUsageForecast: t.procedure
    .input(Schema.toStandardSchemaV1(GetUsageForecastRequestSchema))
    .output(Schema.toStandardSchemaV1(GetUsageForecastResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
