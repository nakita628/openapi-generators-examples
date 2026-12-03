import { os } from '@orpc/server'
import { GetGrantRequestSchema, GetGrantResponseSchema } from '../components'

export const postXAmzTargetAWSLicenseManagerGetGrant = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLicenseManager.GetGrant',
    description: 'Gets detailed information about the specified grant.',
    successDescription: 'Success',
  })
  .input(GetGrantRequestSchema)
  .output(GetGrantResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
