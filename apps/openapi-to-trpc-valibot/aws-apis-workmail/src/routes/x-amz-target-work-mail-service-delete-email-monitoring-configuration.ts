import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteEmailMonitoringConfigurationRequestSchema,
  DeleteEmailMonitoringConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceDeleteEmailMonitoringConfigurationRouter = t.router({
  postXAmzTargetWorkMailServiceDeleteEmailMonitoringConfiguration: t.procedure
    .input(DeleteEmailMonitoringConfigurationRequestSchema)
    .output(DeleteEmailMonitoringConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
