import { os } from '@orpc/server'
import { ListLicensesRequestSchema, ListLicensesResponseSchema } from '../components'

export const postXAmzTargetAWSLicenseManagerListLicenses = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLicenseManager.ListLicenses',
    description: 'Lists the licenses for your account.',
    successDescription: 'Success',
  })
  .input(ListLicensesRequestSchema)
  .output(ListLicensesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
