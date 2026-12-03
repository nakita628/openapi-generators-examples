import { initTRPC, TRPCError } from '@trpc/server'
import {
  PutEmailMonitoringConfigurationRequestSchema,
  PutEmailMonitoringConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServicePutEmailMonitoringConfigurationRouter = t.router({
  postXAmzTargetWorkMailServicePutEmailMonitoringConfiguration: t.procedure
    .input(PutEmailMonitoringConfigurationRequestSchema)
    .output(PutEmailMonitoringConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
