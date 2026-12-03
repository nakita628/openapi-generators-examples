import { os } from '@orpc/server'
import { AcceptGrantRequestSchema, AcceptGrantResponseSchema } from '../components'

export const postXAmzTargetAWSLicenseManagerAcceptGrant = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLicenseManager.AcceptGrant',
    description: 'Accepts the specified grant.',
    successDescription: 'Success',
  })
  .input(AcceptGrantRequestSchema)
  .output(AcceptGrantResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
