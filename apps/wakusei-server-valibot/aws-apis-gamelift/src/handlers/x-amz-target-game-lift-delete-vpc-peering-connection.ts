import { os } from '@orpc/server'
import {
  DeleteVpcPeeringConnectionInputSchema,
  DeleteVpcPeeringConnectionOutputSchema,
} from '../components'

export const postXAmzTargetGameLiftDeleteVpcPeeringConnection = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GameLift.DeleteVpcPeeringConnection',
    description:
      '<p>Removes a VPC peering connection. To delete the connection, you must have a valid authorization for the VPC peering connection that you want to delete.. </p> <p>Once a valid authorization exists, call this operation from the Amazon Web Services account that is used to manage the Amazon GameLift fleets. Identify the connection to delete by the connection ID and fleet ID. If successful, the connection is removed. </p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
    successDescription: 'Success',
  })
  .input(DeleteVpcPeeringConnectionInputSchema)
  .output(DeleteVpcPeeringConnectionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
