import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateTLSInspectionConfigurationRequestSchema,
  CreateTLSInspectionConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112CreateTLSInspectionConfigurationRouter = t.router({
  postXAmzTargetNetworkFirewall20201112CreateTLSInspectionConfiguration: t.procedure
    .input(CreateTLSInspectionConfigurationRequestSchema)
    .output(CreateTLSInspectionConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
