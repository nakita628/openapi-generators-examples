import { os } from '@orpc/server'
import { DeleteTokenRequestSchema, DeleteTokenResponseSchema } from '../components'

export const postXAmzTargetAWSLicenseManagerDeleteToken = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLicenseManager.DeleteToken',
    description: 'Deletes the specified token. Must be called in the license home Region.',
    successDescription: 'Success',
  })
  .input(DeleteTokenRequestSchema)
  .output(DeleteTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
