import { initTRPC, TRPCError } from '@trpc/server'
import {
  ImportFirewallDomainsRequestSchema,
  ImportFirewallDomainsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverImportFirewallDomainsRouter = t.router({
  postXAmzTargetRoute53ResolverImportFirewallDomains: t.procedure
    .input(ImportFirewallDomainsRequestSchema)
    .output(ImportFirewallDomainsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
