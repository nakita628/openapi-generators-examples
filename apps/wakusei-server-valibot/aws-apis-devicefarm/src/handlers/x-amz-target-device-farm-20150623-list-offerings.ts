import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListOfferingsResultSchema } from '../components'

export const postXAmzTargetDeviceFarm20150623ListOfferings = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.ListOfferings',
    description:
      'Returns a list of products or offerings that the user can manage through the API. Each offering record indicates the recurring price per unit and the frequency for that offering. The API returns a <code>NotEligible</code> error if the user is not permitted to invoke the operation. If you must be able to invoke this operation, contact <a href="mailto:aws-devicefarm-support@amazon.com">aws-devicefarm-support@amazon.com</a>.',
    successDescription: 'Success',
  })
  .input(v.object({ nextToken: v.optional(v.string()) }))
  .output(ListOfferingsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
