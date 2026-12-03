import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionReplaceRouteTableAssociation = os
  .route({
    method: 'GET',
    path: '/#Action=ReplaceRouteTableAssociation',
    description:
      '<p>Changes the route table associated with a given subnet, internet gateway, or virtual private gateway in a VPC. After the operation completes, the subnet or gateway uses the routes in the new route table. For more information about route tables, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Route_Tables.html">Route tables</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p> <p>You can also use this operation to change which table is the main route table in the VPC. Specify the main route table\'s association ID and the route table ID of the new main route table.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      AssociationId: v.string(),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      RouteTableId: v.string(),
      Action: v.literal('ReplaceRouteTableAssociation'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionReplaceRouteTableAssociation = os
  .route({
    method: 'POST',
    path: '/#Action=ReplaceRouteTableAssociation',
    description:
      '<p>Changes the route table associated with a given subnet, internet gateway, or virtual private gateway in a VPC. After the operation completes, the subnet or gateway uses the routes in the new route table. For more information about route tables, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Route_Tables.html">Route tables</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p> <p>You can also use this operation to change which table is the main route table in the VPC. Specify the main route table\'s association ID and the route table ID of the new main route table.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('ReplaceRouteTableAssociation'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
