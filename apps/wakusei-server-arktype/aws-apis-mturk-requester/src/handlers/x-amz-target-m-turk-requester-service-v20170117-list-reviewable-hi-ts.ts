import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  EntityIdSchema,
  ListReviewableHITsResponseSchema,
  ReviewableHITStatusSchema,
} from '../components'

export const postXAmzTargetMTurkRequesterServiceV20170117ListReviewableHITs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewableHITs',
    description:
      ' The <code>ListReviewableHITs</code> operation retrieves the HITs with Status equal to Reviewable or Status equal to Reviewing that belong to the Requester calling the operation. ',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'HITTypeId?': type(EntityIdSchema).and(
        type('unknown').describe(
          ' The ID of the HIT type of the HITs to consider for the query. If not specified, all HITs for the Reviewer are considered ',
        ),
      ),
      'Status?': type(ReviewableHITStatusSchema).and(
        type('unknown').describe(
          ' Can be either <code>Reviewable</code> or <code>Reviewing</code>. Reviewable is the default value. ',
        ),
      ),
    }),
  )
  .output(ListReviewableHITsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
