import { os } from '@orpc/server'
import {
  DescribeRouterConfigurationRequestSchema,
  DescribeRouterConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetOvertureServiceDescribeRouterConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OvertureService.DescribeRouterConfiguration',
    description: ' Details about the router. ',
    successDescription: 'Success',
  })
  .input(DescribeRouterConfigurationRequestSchema)
  .output(DescribeRouterConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
