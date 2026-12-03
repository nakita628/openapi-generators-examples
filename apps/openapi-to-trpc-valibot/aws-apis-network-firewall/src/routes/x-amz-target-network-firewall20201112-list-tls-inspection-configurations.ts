import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListTLSInspectionConfigurationsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112ListTLSInspectionConfigurationsRouter = t.router({
  postXAmzTargetNetworkFirewall20201112ListTLSInspectionConfigurations: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListTLSInspectionConfigurationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
