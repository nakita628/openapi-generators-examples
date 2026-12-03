import { os } from '@orpc/server'
import { DeleteProtectionRequestSchema, DeleteProtectionResponseSchema } from '../components'

export const postXAmzTargetAWSShield20160616DeleteProtection = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSShield_20160616.DeleteProtection',
    description: 'Deletes an Shield Advanced <a>Protection</a>.',
    successDescription: 'Success',
  })
  .input(DeleteProtectionRequestSchema)
  .output(DeleteProtectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
