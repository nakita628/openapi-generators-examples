import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteMonitorRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastDeleteMonitorRouter = t.router({
  postXAmzTargetAmazonForecastDeleteMonitor: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteMonitorRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
