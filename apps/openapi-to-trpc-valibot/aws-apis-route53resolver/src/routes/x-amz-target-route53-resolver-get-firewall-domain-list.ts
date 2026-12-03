import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetFirewallDomainListRequestSchema,
  GetFirewallDomainListResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverGetFirewallDomainListRouter = t.router({
  postXAmzTargetRoute53ResolverGetFirewallDomainList: t.procedure
    .input(GetFirewallDomainListRequestSchema)
    .output(GetFirewallDomainListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
