import { os } from '@orpc/server'
import {
  UpdateExpirationForHITRequestSchema,
  UpdateExpirationForHITResponseSchema,
} from '../components'

export const postXAmzTargetMTurkRequesterServiceV20170117UpdateExpirationForHIT = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateExpirationForHIT',
    description:
      ' The <code>UpdateExpirationForHIT</code> operation allows you update the expiration time of a HIT. If you update it to a time in the past, the HIT will be immediately expired. ',
    successDescription: 'Success',
  })
  .input(UpdateExpirationForHITRequestSchema)
  .output(UpdateExpirationForHITResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
