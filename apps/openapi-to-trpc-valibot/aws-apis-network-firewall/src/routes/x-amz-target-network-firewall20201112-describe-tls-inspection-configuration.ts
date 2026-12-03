import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeTLSInspectionConfigurationRequestSchema,
  DescribeTLSInspectionConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112DescribeTLSInspectionConfigurationRouter = t.router({
  postXAmzTargetNetworkFirewall20201112DescribeTLSInspectionConfiguration: t.procedure
    .input(DescribeTLSInspectionConfigurationRequestSchema)
    .output(DescribeTLSInspectionConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
