import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListFirewallsResponseSchema, VpcIdsSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112ListFirewallsRouter = t.router({
  postXAmzTargetNetworkFirewall20201112ListFirewalls: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          VpcIds: v.intersect([
            VpcIdsSchema,
            v.pipe(
              v.any(),
              v.description(
                'The unique identifiers of the VPCs that you want Network Firewall to retrieve the firewalls for. Leave this blank to retrieve all firewalls that you have defined.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListFirewallsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
