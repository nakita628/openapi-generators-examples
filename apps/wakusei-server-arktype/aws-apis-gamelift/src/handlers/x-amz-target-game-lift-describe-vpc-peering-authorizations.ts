import { os } from '@orpc/server'
import {
  DescribeVpcPeeringAuthorizationsInputSchema,
  DescribeVpcPeeringAuthorizationsOutputSchema,
} from '../components'

export const postXAmzTargetGameLiftDescribeVpcPeeringAuthorizations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GameLift.DescribeVpcPeeringAuthorizations',
    description:
      '<p>Retrieves valid VPC peering authorizations that are pending for the Amazon Web Services account. This operation returns all VPC peering authorizations and requests for peering. This includes those initiated and received by this account. </p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
    successDescription: 'Success',
  })
  .input(DescribeVpcPeeringAuthorizationsInputSchema)
  .output(DescribeVpcPeeringAuthorizationsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
