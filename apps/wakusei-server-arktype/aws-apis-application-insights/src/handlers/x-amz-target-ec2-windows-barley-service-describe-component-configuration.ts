import { os } from '@orpc/server'
import {
  DescribeComponentConfigurationRequestSchema,
  DescribeComponentConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetEC2WindowsBarleyServiceDescribeComponentConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=EC2WindowsBarleyService.DescribeComponentConfiguration',
    description: 'Describes the monitoring configuration of the component.',
    successDescription: 'Success',
  })
  .input(DescribeComponentConfigurationRequestSchema)
  .output(DescribeComponentConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
