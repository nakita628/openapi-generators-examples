import { os } from '@orpc/server'
import { ListLicenseVersionsRequestSchema, ListLicenseVersionsResponseSchema } from '../components'

export const postXAmzTargetAWSLicenseManagerListLicenseVersions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLicenseManager.ListLicenseVersions',
    description: 'Lists all versions of the specified license.',
    successDescription: 'Success',
  })
  .input(ListLicenseVersionsRequestSchema)
  .output(ListLicenseVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
