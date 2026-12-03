import { os } from '@orpc/server'
import { RenewOfferingRequestSchema, RenewOfferingResultSchema } from '../components'

export const postXAmzTargetDeviceFarm20150623RenewOffering = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.RenewOffering',
    description:
      'Explicitly sets the quantity of devices to renew for an offering, starting from the <code>effectiveDate</code> of the next period. The API returns a <code>NotEligible</code> error if the user is not permitted to invoke the operation. If you must be able to invoke this operation, contact <a href="mailto:aws-devicefarm-support@amazon.com">aws-devicefarm-support@amazon.com</a>.',
    successDescription: 'Success',
  })
  .input(RenewOfferingRequestSchema)
  .output(RenewOfferingResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
