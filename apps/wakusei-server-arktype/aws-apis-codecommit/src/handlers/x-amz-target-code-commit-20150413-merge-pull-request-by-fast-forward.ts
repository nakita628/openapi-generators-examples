import { os } from '@orpc/server'
import {
  MergePullRequestByFastForwardInputSchema,
  MergePullRequestByFastForwardOutputSchema,
} from '../components'

export const postXAmzTargetCodeCommit20150413MergePullRequestByFastForward = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.MergePullRequestByFastForward',
    description:
      'Attempts to merge the source commit of a pull request into the specified destination branch for that pull request at the specified commit using the fast-forward merge strategy. If the merge is successful, it closes the pull request.',
    successDescription: 'Success',
  })
  .input(MergePullRequestByFastForwardInputSchema)
  .output(MergePullRequestByFastForwardOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
