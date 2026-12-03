import { os } from '@orpc/server'
import * as z from 'zod'
import { GetOfferingStatusResultSchema } from '../components'

export const postXAmzTargetDeviceFarm20150623GetOfferingStatus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.GetOfferingStatus',
    description:
      'Gets the current status and future status of all offerings purchased by an AWS account. The response indicates how many offerings are currently available and the offerings that will be available in the next period. The API returns a <code>NotEligible</code> error if the user is not permitted to invoke the operation. If you must be able to invoke this operation, contact <a href="mailto:aws-devicefarm-support@amazon.com">aws-devicefarm-support@amazon.com</a>.',
    successDescription: 'Success',
  })
  .input(z.object({ nextToken: z.string().exactOptional() }))
  .output(GetOfferingStatusResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
