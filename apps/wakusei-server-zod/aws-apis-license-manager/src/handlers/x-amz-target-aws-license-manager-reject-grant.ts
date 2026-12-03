import { os } from '@orpc/server'
import { RejectGrantRequestSchema, RejectGrantResponseSchema } from '../components'

export const postXAmzTargetAWSLicenseManagerRejectGrant = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLicenseManager.RejectGrant',
    description: 'Rejects the specified grant.',
    successDescription: 'Success',
  })
  .input(RejectGrantRequestSchema)
  .output(RejectGrantResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
