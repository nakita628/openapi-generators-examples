import { os } from '@orpc/server'
import {
  MergePullRequestBySquashInputSchema,
  MergePullRequestBySquashOutputSchema,
} from '../components'

export const postXAmzTargetCodeCommit20150413MergePullRequestBySquash = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.MergePullRequestBySquash',
    description:
      'Attempts to merge the source commit of a pull request into the specified destination branch for that pull request at the specified commit using the squash merge strategy. If the merge is successful, it closes the pull request.',
    successDescription: 'Success',
  })
  .input(MergePullRequestBySquashInputSchema)
  .output(MergePullRequestBySquashOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
