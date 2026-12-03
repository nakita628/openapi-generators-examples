import { os } from '@orpc/server'
import {
  DescribeLoggingConfigurationRequestSchema,
  DescribeLoggingConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetNetworkFirewall20201112DescribeLoggingConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=NetworkFirewall_20201112.DescribeLoggingConfiguration',
    description: 'Returns the logging configuration for the specified firewall. ',
    successDescription: 'Success',
  })
  .input(DescribeLoggingConfigurationRequestSchema)
  .output(DescribeLoggingConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
