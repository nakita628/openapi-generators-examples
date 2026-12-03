import { os } from '@orpc/server'
import { GetHITRequestSchema, GetHITResponseSchema } from '../components'

export const postXAmzTargetMTurkRequesterServiceV20170117GetHIT = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.GetHIT',
    description: ' The <code>GetHIT</code> operation retrieves the details of the specified HIT. ',
    successDescription: 'Success',
  })
  .input(GetHITRequestSchema)
  .output(GetHITResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
