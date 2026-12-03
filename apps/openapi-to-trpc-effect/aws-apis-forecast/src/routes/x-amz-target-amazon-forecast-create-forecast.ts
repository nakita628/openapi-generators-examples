import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateForecastRequestSchema, CreateForecastResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastCreateForecastRouter = t.router({
  postXAmzTargetAmazonForecastCreateForecast: t.procedure
    .input(Schema.toStandardSchemaV1(CreateForecastRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateForecastResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
