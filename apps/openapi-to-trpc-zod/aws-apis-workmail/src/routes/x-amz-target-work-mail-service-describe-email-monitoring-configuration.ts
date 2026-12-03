import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeEmailMonitoringConfigurationRequestSchema,
  DescribeEmailMonitoringConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceDescribeEmailMonitoringConfigurationRouter = t.router({
  postXAmzTargetWorkMailServiceDescribeEmailMonitoringConfiguration: t.procedure
    .input(DescribeEmailMonitoringConfigurationRequestSchema)
    .output(DescribeEmailMonitoringConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
