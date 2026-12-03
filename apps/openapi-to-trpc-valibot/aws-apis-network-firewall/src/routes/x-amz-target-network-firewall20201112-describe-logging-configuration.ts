import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeLoggingConfigurationRequestSchema,
  DescribeLoggingConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112DescribeLoggingConfigurationRouter = t.router({
  postXAmzTargetNetworkFirewall20201112DescribeLoggingConfiguration: t.procedure
    .input(DescribeLoggingConfigurationRequestSchema)
    .output(DescribeLoggingConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
