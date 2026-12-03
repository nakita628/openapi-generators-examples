import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeForecastRequestSchema, DescribeForecastResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastDescribeForecastRouter = t.router({
  postXAmzTargetAmazonForecastDescribeForecast: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeForecastRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeForecastResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
