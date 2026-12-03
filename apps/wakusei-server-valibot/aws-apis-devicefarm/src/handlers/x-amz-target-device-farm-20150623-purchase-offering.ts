import { os } from '@orpc/server'
import { PurchaseOfferingRequestSchema, PurchaseOfferingResultSchema } from '../components'

export const postXAmzTargetDeviceFarm20150623PurchaseOffering = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.PurchaseOffering',
    description:
      'Immediately purchases offerings for an AWS account. Offerings renew with the latest total purchased quantity for an offering, unless the renewal was overridden. The API returns a <code>NotEligible</code> error if the user is not permitted to invoke the operation. If you must be able to invoke this operation, contact <a href="mailto:aws-devicefarm-support@amazon.com">aws-devicefarm-support@amazon.com</a>.',
    successDescription: 'Success',
  })
  .input(PurchaseOfferingRequestSchema)
  .output(PurchaseOfferingResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
