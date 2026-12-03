import { os } from '@orpc/server'
import {
  ListDistributedGrantsRequestSchema,
  ListDistributedGrantsResponseSchema,
} from '../components'

export const postXAmzTargetAWSLicenseManagerListDistributedGrants = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLicenseManager.ListDistributedGrants',
    description: 'Lists the grants distributed for the specified license.',
    successDescription: 'Success',
  })
  .input(ListDistributedGrantsRequestSchema)
  .output(ListDistributedGrantsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
