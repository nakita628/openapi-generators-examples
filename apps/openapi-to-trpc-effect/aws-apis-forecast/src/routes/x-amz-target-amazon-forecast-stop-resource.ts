import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StopResourceRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastStopResourceRouter = t.router({
  postXAmzTargetAmazonForecastStopResource: t.procedure
    .input(Schema.toStandardSchemaV1(StopResourceRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
