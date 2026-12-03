import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListTLSInspectionConfigurationsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112ListTLSInspectionConfigurationsRouter = t.router({
  postXAmzTargetNetworkFirewall20201112ListTLSInspectionConfigurations: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListTLSInspectionConfigurationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
