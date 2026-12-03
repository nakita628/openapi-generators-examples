import { os } from '@orpc/server'
import {
  DescribeVpcPeeringConnectionsInputSchema,
  DescribeVpcPeeringConnectionsOutputSchema,
} from '../components'

export const postXAmzTargetGameLiftDescribeVpcPeeringConnections = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GameLift.DescribeVpcPeeringConnections',
    description:
      '<p>Retrieves information on VPC peering connections. Use this operation to get peering information for all fleets or for one specific fleet ID. </p> <p>To retrieve connection information, call this operation from the Amazon Web Services account that is used to manage the Amazon GameLift fleets. Specify a fleet ID or leave the parameter empty to retrieve all connection records. If successful, the retrieved information includes both active and pending connections. Active connections identify the IpV4 CIDR block that the VPC uses to connect. </p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
    successDescription: 'Success',
  })
  .input(DescribeVpcPeeringConnectionsInputSchema)
  .output(DescribeVpcPeeringConnectionsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
