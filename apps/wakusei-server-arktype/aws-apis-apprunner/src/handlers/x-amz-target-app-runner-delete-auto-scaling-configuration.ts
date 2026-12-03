import { os } from '@orpc/server'
import {
  DeleteAutoScalingConfigurationRequestSchema,
  DeleteAutoScalingConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetAppRunnerDeleteAutoScalingConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AppRunner.DeleteAutoScalingConfiguration',
    description:
      "Delete an App Runner automatic scaling configuration resource. You can delete a specific revision or the latest active revision. You can't delete a configuration that's used by one or more App Runner services.",
    successDescription: 'Success',
  })
  .input(DeleteAutoScalingConfigurationRequestSchema)
  .output(DeleteAutoScalingConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
