import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListFirewallsResponseSchema, VpcIdsSchema } from '../components'

export const postXAmzTargetNetworkFirewall20201112ListFirewalls = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=NetworkFirewall_20201112.ListFirewalls',
    description:
      '<p>Retrieves the metadata for the firewalls that you have defined. If you provide VPC identifiers in your request, this returns only the firewalls for those VPCs.</p> <p>Depending on your setting for max results and the number of firewalls, a single call might not return the full list. </p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      VpcIds: v.optional(
        v.intersect([
          VpcIdsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The unique identifiers of the VPCs that you want Network Firewall to retrieve the firewalls for. Leave this blank to retrieve all firewalls that you have defined.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListFirewallsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
