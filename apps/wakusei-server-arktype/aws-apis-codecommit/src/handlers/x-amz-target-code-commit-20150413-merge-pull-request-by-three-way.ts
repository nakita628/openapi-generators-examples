import { os } from '@orpc/server'
import {
  MergePullRequestByThreeWayInputSchema,
  MergePullRequestByThreeWayOutputSchema,
} from '../components'

export const postXAmzTargetCodeCommit20150413MergePullRequestByThreeWay = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.MergePullRequestByThreeWay',
    description:
      'Attempts to merge the source commit of a pull request into the specified destination branch for that pull request at the specified commit using the three-way merge strategy. If the merge is successful, it closes the pull request.',
    successDescription: 'Success',
  })
  .input(MergePullRequestByThreeWayInputSchema)
  .output(MergePullRequestByThreeWayOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
