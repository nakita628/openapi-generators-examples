import { os } from '@orpc/server'
import {
  GetPullRequestOverrideStateInputSchema,
  GetPullRequestOverrideStateOutputSchema,
} from '../components'

export const postXAmzTargetCodeCommit20150413GetPullRequestOverrideState = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.GetPullRequestOverrideState',
    description:
      'Returns information about whether approval rules have been set aside (overridden) for a pull request, and if so, the Amazon Resource Name (ARN) of the user or identity that overrode the rules and their requirements for the pull request.',
    successDescription: 'Success',
  })
  .input(GetPullRequestOverrideStateInputSchema)
  .output(GetPullRequestOverrideStateOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
