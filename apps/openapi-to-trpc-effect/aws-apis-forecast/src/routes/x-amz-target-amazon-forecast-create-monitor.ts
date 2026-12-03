import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateMonitorRequestSchema, CreateMonitorResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastCreateMonitorRouter = t.router({
  postXAmzTargetAmazonForecastCreateMonitor: t.procedure
    .input(Schema.toStandardSchemaV1(CreateMonitorRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateMonitorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
