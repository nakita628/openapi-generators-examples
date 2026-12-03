import { os } from '@orpc/server'
import { CheckoutLicenseRequestSchema, CheckoutLicenseResponseSchema } from '../components'

export const postXAmzTargetAWSLicenseManagerCheckoutLicense = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLicenseManager.CheckoutLicense',
    description:
      '<p>Checks out the specified license.</p> <note> <p>If the account that created the license is the same that is performing the check out, you must specify the account as the beneficiary.</p> </note>',
    successDescription: 'Success',
  })
  .input(CheckoutLicenseRequestSchema)
  .output(CheckoutLicenseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
