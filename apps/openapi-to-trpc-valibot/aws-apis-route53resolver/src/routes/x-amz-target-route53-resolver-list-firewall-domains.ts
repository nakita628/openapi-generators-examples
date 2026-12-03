import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListFirewallDomainsResponseSchema, ResourceIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverListFirewallDomainsRouter = t.router({
  postXAmzTargetRoute53ResolverListFirewallDomains: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        FirewallDomainListId: v.intersect([
          ResourceIdSchema,
          v.pipe(
            v.any(),
            v.description('The ID of the domain list whose domains you want to retrieve. '),
          ),
        ]),
      }),
    )
    .output(ListFirewallDomainsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
