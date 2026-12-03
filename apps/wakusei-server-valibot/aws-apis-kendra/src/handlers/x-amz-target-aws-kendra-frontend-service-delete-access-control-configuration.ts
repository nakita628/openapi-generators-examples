import { os } from '@orpc/server'
import {
  DeleteAccessControlConfigurationRequestSchema,
  DeleteAccessControlConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetAWSKendraFrontendServiceDeleteAccessControlConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSKendraFrontendService.DeleteAccessControlConfiguration',
    description:
      'Deletes an access control configuration that you created for your documents in an index. This includes user and group access information for your documents. This is useful for user context filtering, where search results are filtered based on the user or their group access to documents.',
    successDescription: 'Success',
  })
  .input(DeleteAccessControlConfigurationRequestSchema)
  .output(DeleteAccessControlConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
