import { os } from '@orpc/server'
import {
  CheckoutBorrowLicenseRequestSchema,
  CheckoutBorrowLicenseResponseSchema,
} from '../components'

export const postXAmzTargetAWSLicenseManagerCheckoutBorrowLicense = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLicenseManager.CheckoutBorrowLicense',
    description: 'Checks out the specified license for offline use.',
    successDescription: 'Success',
  })
  .input(CheckoutBorrowLicenseRequestSchema)
  .output(CheckoutBorrowLicenseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
