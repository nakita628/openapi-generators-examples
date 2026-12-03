import { os } from '@orpc/server'
import {
  UpdateHITReviewStatusRequestSchema,
  UpdateHITReviewStatusResponseSchema,
} from '../components'

export const postXAmzTargetMTurkRequesterServiceV20170117UpdateHITReviewStatus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.UpdateHITReviewStatus',
    description:
      ' The <code>UpdateHITReviewStatus</code> operation updates the status of a HIT. If the status is Reviewable, this operation can update the status to Reviewing, or it can revert a Reviewing HIT back to the Reviewable status. ',
    successDescription: 'Success',
  })
  .input(UpdateHITReviewStatusRequestSchema)
  .output(UpdateHITReviewStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
