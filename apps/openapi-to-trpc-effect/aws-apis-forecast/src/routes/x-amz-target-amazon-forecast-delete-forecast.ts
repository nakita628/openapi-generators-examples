import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteForecastRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastDeleteForecastRouter = t.router({
  postXAmzTargetAmazonForecastDeleteForecast: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteForecastRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
