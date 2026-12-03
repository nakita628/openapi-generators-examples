import { os } from '@orpc/server'
import {
  DescribeConfigurationsRequestSchema,
  DescribeConfigurationsResponseSchema,
} from '../components'

export const postXAmzTargetAWSPoseidonServiceV20151101DescribeConfigurations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeConfigurations',
    description:
      '<p>Retrieves attributes for a list of configuration item IDs.</p> <note> <p>All of the supplied IDs must be for the same asset type from one of the following:</p> <ul> <li> <p>server</p> </li> <li> <p>application</p> </li> <li> <p>process</p> </li> <li> <p>connection</p> </li> </ul> <p>Output fields are specific to the asset type specified. For example, the output for a <i>server</i> configuration item includes a list of attributes about the server, such as host name, operating system, number of network cards, etc.</p> <p>For a complete list of outputs for each asset type, see <a href="https://docs.aws.amazon.com/application-discovery/latest/userguide/discovery-api-queries.html#DescribeConfigurations">Using the DescribeConfigurations Action</a> in the <i>Amazon Web Services Application Discovery Service User Guide</i>.</p> </note>',
    successDescription: 'Success',
  })
  .input(DescribeConfigurationsRequestSchema)
  .output(DescribeConfigurationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
