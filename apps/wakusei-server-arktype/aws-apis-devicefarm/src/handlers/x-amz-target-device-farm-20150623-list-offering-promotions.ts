import { os } from '@orpc/server'
import {
  ListOfferingPromotionsRequestSchema,
  ListOfferingPromotionsResultSchema,
} from '../components'

export const postXAmzTargetDeviceFarm20150623ListOfferingPromotions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.ListOfferingPromotions',
    description:
      'Returns a list of offering promotions. Each offering promotion record contains the ID and description of the promotion. The API returns a <code>NotEligible</code> error if the caller is not permitted to invoke the operation. Contact <a href="mailto:aws-devicefarm-support@amazon.com">aws-devicefarm-support@amazon.com</a> if you must be able to invoke this operation.',
    successDescription: 'Success',
  })
  .input(ListOfferingPromotionsRequestSchema)
  .output(ListOfferingPromotionsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
