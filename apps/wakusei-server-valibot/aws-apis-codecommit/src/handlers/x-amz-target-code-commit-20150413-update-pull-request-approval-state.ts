import { os } from '@orpc/server'
import { UpdatePullRequestApprovalStateInputSchema } from '../components'

export const postXAmzTargetCodeCommit20150413UpdatePullRequestApprovalState = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalState',
    description:
      "Updates the state of a user's approval on a pull request. The user is derived from the signed-in account when the request is made.",
    successDescription: 'Success',
  })
  .input(UpdatePullRequestApprovalStateInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
