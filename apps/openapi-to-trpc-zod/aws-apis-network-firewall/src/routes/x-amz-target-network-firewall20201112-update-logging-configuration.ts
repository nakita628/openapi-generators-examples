import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateLoggingConfigurationRequestSchema,
  UpdateLoggingConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112UpdateLoggingConfigurationRouter = t.router({
  postXAmzTargetNetworkFirewall20201112UpdateLoggingConfiguration: t.procedure
    .input(UpdateLoggingConfigurationRequestSchema)
    .output(UpdateLoggingConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
