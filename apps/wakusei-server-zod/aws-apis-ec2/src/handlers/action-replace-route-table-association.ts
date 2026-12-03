import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionReplaceRouteTableAssociation = os
  .route({
    method: 'GET',
    path: '/#Action=ReplaceRouteTableAssociation',
    description:
      '<p>Changes the route table associated with a given subnet, internet gateway, or virtual private gateway in a VPC. After the operation completes, the subnet or gateway uses the routes in the new route table. For more information about route tables, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Route_Tables.html">Route tables</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p> <p>You can also use this operation to change which table is the main route table in the VPC. Specify the main route table\'s association ID and the route table ID of the new main route table.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AssociationId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      RouteTableId: z.string(),
      Action: z.literal('ReplaceRouteTableAssociation'),
      Version: z.literal('2016-11-15'),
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
    z.object({
      Action: z.literal('ReplaceRouteTableAssociation'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
