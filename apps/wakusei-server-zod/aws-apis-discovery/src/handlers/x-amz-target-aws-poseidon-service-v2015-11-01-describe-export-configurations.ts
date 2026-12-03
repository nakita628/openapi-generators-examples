import { os } from '@orpc/server'
import {
  DescribeExportConfigurationsRequestSchema,
  DescribeExportConfigurationsResponseSchema,
} from '../components'

export const postXAmzTargetAWSPoseidonServiceV20151101DescribeExportConfigurations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeExportConfigurations',
    description:
      ' <code>DescribeExportConfigurations</code> is deprecated. Use <a href="https://docs.aws.amazon.com/application-discovery/latest/APIReference/API_DescribeExportTasks.html">DescribeExportTasks</a>, instead.',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(DescribeExportConfigurationsRequestSchema)
  .output(DescribeExportConfigurationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
