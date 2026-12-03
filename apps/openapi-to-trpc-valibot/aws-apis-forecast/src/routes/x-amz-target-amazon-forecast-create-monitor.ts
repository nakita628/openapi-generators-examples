import { initTRPC, TRPCError } from '@trpc/server'
import { CreateMonitorRequestSchema, CreateMonitorResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastCreateMonitorRouter = t.router({
  postXAmzTargetAmazonForecastCreateMonitor: t.procedure
    .input(CreateMonitorRequestSchema)
    .output(CreateMonitorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
