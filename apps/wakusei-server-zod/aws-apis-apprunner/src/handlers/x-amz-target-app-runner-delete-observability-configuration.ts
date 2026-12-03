import { os } from '@orpc/server'
import {
  DeleteObservabilityConfigurationRequestSchema,
  DeleteObservabilityConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetAppRunnerDeleteObservabilityConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AppRunner.DeleteObservabilityConfiguration',
    description:
      "Delete an App Runner observability configuration resource. You can delete a specific revision or the latest active revision. You can't delete a configuration that's used by one or more App Runner services.",
    successDescription: 'Success',
  })
  .input(DeleteObservabilityConfigurationRequestSchema)
  .output(DeleteObservabilityConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
