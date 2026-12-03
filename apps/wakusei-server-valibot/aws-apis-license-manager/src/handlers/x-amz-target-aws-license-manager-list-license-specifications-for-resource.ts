import { os } from '@orpc/server'
import {
  ListLicenseSpecificationsForResourceRequestSchema,
  ListLicenseSpecificationsForResourceResponseSchema,
} from '../components'

export const postXAmzTargetAWSLicenseManagerListLicenseSpecificationsForResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLicenseManager.ListLicenseSpecificationsForResource',
    description: 'Describes the license configurations for the specified resource.',
    successDescription: 'Success',
  })
  .input(ListLicenseSpecificationsForResourceRequestSchema)
  .output(ListLicenseSpecificationsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
