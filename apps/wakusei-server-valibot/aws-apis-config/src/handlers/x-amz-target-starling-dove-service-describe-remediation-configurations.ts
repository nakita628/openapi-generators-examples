import { os } from '@orpc/server'
import {
  DescribeRemediationConfigurationsRequestSchema,
  DescribeRemediationConfigurationsResponseSchema,
} from '../components'

export const postXAmzTargetStarlingDoveServiceDescribeRemediationConfigurations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StarlingDoveService.DescribeRemediationConfigurations',
    description: 'Returns the details of one or more remediation configurations.',
    successDescription: 'Success',
  })
  .input(DescribeRemediationConfigurationsRequestSchema)
  .output(DescribeRemediationConfigurationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
