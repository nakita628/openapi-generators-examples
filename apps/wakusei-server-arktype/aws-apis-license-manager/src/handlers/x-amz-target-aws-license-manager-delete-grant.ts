import { os } from '@orpc/server'
import { DeleteGrantRequestSchema, DeleteGrantResponseSchema } from '../components'

export const postXAmzTargetAWSLicenseManagerDeleteGrant = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLicenseManager.DeleteGrant',
    description: 'Deletes the specified grant.',
    successDescription: 'Success',
  })
  .input(DeleteGrantRequestSchema)
  .output(DeleteGrantResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
