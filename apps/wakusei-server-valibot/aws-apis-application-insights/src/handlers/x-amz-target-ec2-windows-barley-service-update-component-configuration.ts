import { os } from '@orpc/server'
import {
  UpdateComponentConfigurationRequestSchema,
  UpdateComponentConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetEC2WindowsBarleyServiceUpdateComponentConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=EC2WindowsBarleyService.UpdateComponentConfiguration',
    description:
      'Updates the monitoring configurations for the component. The configuration input parameter is an escaped JSON of the configuration and should match the schema of what is returned by <code>DescribeComponentConfigurationRecommendation</code>. ',
    successDescription: 'Success',
  })
  .input(UpdateComponentConfigurationRequestSchema)
  .output(UpdateComponentConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
