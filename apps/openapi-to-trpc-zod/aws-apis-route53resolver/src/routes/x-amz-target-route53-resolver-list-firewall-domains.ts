import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListFirewallDomainsResponseSchema, ResourceIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverListFirewallDomainsRouter = t.router({
  postXAmzTargetRoute53ResolverListFirewallDomains: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        FirewallDomainListId: z.intersection(
          ResourceIdSchema,
          z
            .any()
            .meta({
              description: 'The ID of the domain list whose domains you want to retrieve. ',
            }),
        ),
      }),
    )
    .output(ListFirewallDomainsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
