import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateTLSInspectionConfigurationRequestSchema,
  UpdateTLSInspectionConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112UpdateTLSInspectionConfigurationRouter = t.router({
  postXAmzTargetNetworkFirewall20201112UpdateTLSInspectionConfiguration: t.procedure
    .input(UpdateTLSInspectionConfigurationRequestSchema)
    .output(UpdateTLSInspectionConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
