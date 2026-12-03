import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateWhatIfForecastRequestSchema,
  CreateWhatIfForecastResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastCreateWhatIfForecastRouter = t.router({
  postXAmzTargetAmazonForecastCreateWhatIfForecast: t.procedure
    .input(Schema.toStandardSchemaV1(CreateWhatIfForecastRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateWhatIfForecastResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
