import { os } from '@orpc/server'
import {
  DeleteSecurityConfigurationRequestSchema,
  DeleteSecurityConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetAWSGlueDeleteSecurityConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.DeleteSecurityConfiguration',
    description: 'Deletes a specified security configuration.',
    successDescription: 'Success',
  })
  .input(DeleteSecurityConfigurationRequestSchema)
  .output(DeleteSecurityConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
