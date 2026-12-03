import { os } from '@orpc/server'
import {
  DeleteVpcPeeringAuthorizationInputSchema,
  DeleteVpcPeeringAuthorizationOutputSchema,
} from '../components'

export const postXAmzTargetGameLiftDeleteVpcPeeringAuthorization = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GameLift.DeleteVpcPeeringAuthorization',
    description:
      '<p>Cancels a pending VPC peering authorization for the specified VPC. If you need to delete an existing VPC peering connection, use <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_DeleteVpcPeeringConnection.html">DeleteVpcPeeringConnection</a>.</p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
    successDescription: 'Success',
  })
  .input(DeleteVpcPeeringAuthorizationInputSchema)
  .output(DeleteVpcPeeringAuthorizationOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
