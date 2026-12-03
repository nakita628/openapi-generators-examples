import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      HITTypeId: z
        .intersection(
          EntityIdSchema,
          z
            .any()
            .meta({
              description:
                ' The ID of the HIT type of the HITs to consider for the query. If not specified, all HITs for the Reviewer are considered ',
            }),
        )
        .exactOptional(),
      Status: z
        .intersection(
          ReviewableHITStatusSchema,
          z
            .any()
            .meta({
              description:
                ' Can be either <code>Reviewable</code> or <code>Reviewing</code>. Reviewable is the default value. ',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListReviewableHITsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
