import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionAssociateRouteTable = os
  .route({
    method: 'GET',
    path: '/#Action=AssociateRouteTable',
    description:
      '<p>Associates a subnet in your VPC or an internet gateway or virtual private gateway attached to your VPC with a route table in your VPC. This association causes traffic from the subnet or gateway to be routed according to the routes in the route table. The action returns an association ID, which you need in order to disassociate the route table later. A route table can be associated with multiple subnets.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Route_Tables.html">Route tables</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      RouteTableId: v.string(),
      SubnetId: v.optional(v.string()),
      GatewayId: v.optional(v.string()),
      Action: v.literal('AssociateRouteTable'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionAssociateRouteTable = os
  .route({
    method: 'POST',
    path: '/#Action=AssociateRouteTable',
    description:
      '<p>Associates a subnet in your VPC or an internet gateway or virtual private gateway attached to your VPC with a route table in your VPC. This association causes traffic from the subnet or gateway to be routed according to the routes in the route table. The action returns an association ID, which you need in order to disassociate the route table later. A route table can be associated with multiple subnets.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Route_Tables.html">Route tables</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('AssociateRouteTable'), Version: v.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
