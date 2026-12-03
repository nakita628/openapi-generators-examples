import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteVpcPeeringConnection = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteVpcPeeringConnection',
    description:
      "Deletes a VPC peering connection. Either the owner of the requester VPC or the owner of the accepter VPC can delete the VPC peering connection if it's in the <code>active</code> state. The owner of the requester VPC can delete a VPC peering connection in the <code>pending-acceptance</code> state. You cannot delete a VPC peering connection that's in the <code>failed</code> state.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      VpcPeeringConnectionId: z.string(),
      Action: z.literal('DeleteVpcPeeringConnection'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteVpcPeeringConnection = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteVpcPeeringConnection',
    description:
      "Deletes a VPC peering connection. Either the owner of the requester VPC or the owner of the accepter VPC can delete the VPC peering connection if it's in the <code>active</code> state. The owner of the requester VPC can delete a VPC peering connection in the <code>pending-acceptance</code> state. You cannot delete a VPC peering connection that's in the <code>failed</code> state.",
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('DeleteVpcPeeringConnection'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
