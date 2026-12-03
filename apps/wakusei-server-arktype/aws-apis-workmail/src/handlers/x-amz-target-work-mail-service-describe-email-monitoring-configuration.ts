import { os } from '@orpc/server'
import {
  DescribeEmailMonitoringConfigurationRequestSchema,
  DescribeEmailMonitoringConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetWorkMailServiceDescribeEmailMonitoringConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.DescribeEmailMonitoringConfiguration',
    description:
      'Describes the current email monitoring configuration for a specified organization.',
    successDescription: 'Success',
  })
  .input(DescribeEmailMonitoringConfigurationRequestSchema)
  .output(DescribeEmailMonitoringConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
