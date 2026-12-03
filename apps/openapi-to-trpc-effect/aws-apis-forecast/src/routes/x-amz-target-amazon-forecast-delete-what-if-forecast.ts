import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteWhatIfForecastRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastDeleteWhatIfForecastRouter = t.router({
  postXAmzTargetAmazonForecastDeleteWhatIfForecast: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteWhatIfForecastRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
