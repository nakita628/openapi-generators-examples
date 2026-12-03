import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      HITTypeId: v.optional(
        v.intersect([
          EntityIdSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The ID of the HIT type of the HITs to consider for the query. If not specified, all HITs for the Reviewer are considered ',
            ),
          ),
        ]),
      ),
      Status: v.optional(
        v.intersect([
          ReviewableHITStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              ' Can be either <code>Reviewable</code> or <code>Reviewing</code>. Reviewable is the default value. ',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListReviewableHITsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
