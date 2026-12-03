import { os } from '@orpc/server'
import {
  GetSecurityConfigurationRequestSchema,
  GetSecurityConfigurationResponseSchema,
} from '../components'

export const postXAmzTargetAWSGlueGetSecurityConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetSecurityConfiguration',
    description: 'Retrieves a specified security configuration.',
    successDescription: 'Success',
  })
  .input(GetSecurityConfigurationRequestSchema)
  .output(GetSecurityConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
