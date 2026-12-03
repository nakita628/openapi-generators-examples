import { os } from '@orpc/server'
import { ListTokensRequestSchema, ListTokensResponseSchema } from '../components'

export const postXAmzTargetAWSLicenseManagerListTokens = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLicenseManager.ListTokens',
    description: 'Lists your tokens.',
    successDescription: 'Success',
  })
  .input(ListTokensRequestSchema)
  .output(ListTokensResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
