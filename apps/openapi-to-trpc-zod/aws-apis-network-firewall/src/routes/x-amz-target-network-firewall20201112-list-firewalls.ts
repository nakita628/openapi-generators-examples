import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListFirewallsResponseSchema, VpcIdsSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112ListFirewallsRouter = t.router({
  postXAmzTargetNetworkFirewall20201112ListFirewalls: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        VpcIds: z
          .intersection(
            VpcIdsSchema,
            z
              .any()
              .meta({
                description:
                  'The unique identifiers of the VPCs that you want Network Firewall to retrieve the firewalls for. Leave this blank to retrieve all firewalls that you have defined.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListFirewallsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
