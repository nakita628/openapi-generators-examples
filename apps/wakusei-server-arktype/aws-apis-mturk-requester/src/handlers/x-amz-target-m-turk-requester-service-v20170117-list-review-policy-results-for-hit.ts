import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      HITId: type(EntityIdSchema).and(
        type('unknown').describe(
          'The unique identifier of the HIT to retrieve review results for.',
        ),
      ),
      'PolicyLevels?': type(ReviewPolicyLevelListSchema).and(
        type('unknown').describe(
          ' The Policy Level(s) to retrieve review results for - HIT or Assignment. If omitted, the default behavior is to retrieve all data for both policy levels. For a list of all the described policies, see Review Policies. ',
        ),
      ),
      'RetrieveActions?': type(BooleanSchema).and(
        type('unknown').describe(
          ' Specify if the operation should retrieve a list of the actions taken executing the Review Policies and their outcomes. ',
        ),
      ),
      'RetrieveResults?': type(BooleanSchema).and(
        type('unknown').describe(
          ' Specify if the operation should retrieve a list of the results computed by the Review Policies. ',
        ),
      ),
    }),
  )
  .output(ListReviewPolicyResultsForHITResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
