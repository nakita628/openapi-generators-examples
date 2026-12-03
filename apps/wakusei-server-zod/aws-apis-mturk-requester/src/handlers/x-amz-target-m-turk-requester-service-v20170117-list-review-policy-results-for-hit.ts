import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BooleanSchema,
  EntityIdSchema,
  ListReviewPolicyResultsForHITResponseSchema,
  ReviewPolicyLevelListSchema,
} from '../components'

export const postXAmzTargetMTurkRequesterServiceV20170117ListReviewPolicyResultsForHIT = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListReviewPolicyResultsForHIT',
    description:
      ' The <code>ListReviewPolicyResultsForHIT</code> operation retrieves the computed results and the actions taken in the course of executing your Review Policies for a given HIT. For information about how to specify Review Policies when you call CreateHIT, see Review Policies. The ListReviewPolicyResultsForHIT operation can return results for both Assignment-level and HIT-level review results. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      HITId: z.intersection(
        EntityIdSchema,
        z
          .any()
          .meta({
            description: 'The unique identifier of the HIT to retrieve review results for.',
          }),
      ),
      PolicyLevels: z
        .intersection(
          ReviewPolicyLevelListSchema,
          z
            .any()
            .meta({
              description:
                ' The Policy Level(s) to retrieve review results for - HIT or Assignment. If omitted, the default behavior is to retrieve all data for both policy levels. For a list of all the described policies, see Review Policies. ',
            }),
        )
        .exactOptional(),
      RetrieveActions: z
        .intersection(
          BooleanSchema,
          z
            .any()
            .meta({
              description:
                ' Specify if the operation should retrieve a list of the actions taken executing the Review Policies and their outcomes. ',
            }),
        )
        .exactOptional(),
      RetrieveResults: z
        .intersection(
          BooleanSchema,
          z
            .any()
            .meta({
              description:
                ' Specify if the operation should retrieve a list of the results computed by the Review Policies. ',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListReviewPolicyResultsForHITResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
