import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteVpcPeeringConnection = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteVpcPeeringConnection',
    description:
      "Deletes a VPC peering connection. Either the owner of the requester VPC or the owner of the accepter VPC can delete the VPC peering connection if it's in the <code>active</code> state. The owner of the requester VPC can delete a VPC peering connection in the <code>pending-acceptance</code> state. You cannot delete a VPC peering connection that's in the <code>failed</code> state.",
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      VpcPeeringConnectionId: type('string'),
      Action: type("'DeleteVpcPeeringConnection'"),
      Version: type("'2016-11-15'"),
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
  .input(type({ Action: type("'DeleteVpcPeeringConnection'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
