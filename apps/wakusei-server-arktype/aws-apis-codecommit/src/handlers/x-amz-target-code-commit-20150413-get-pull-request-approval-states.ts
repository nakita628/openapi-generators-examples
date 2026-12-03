import { os } from '@orpc/server'
import {
  GetPullRequestApprovalStatesInputSchema,
  GetPullRequestApprovalStatesOutputSchema,
} from '../components'

export const postXAmzTargetCodeCommit20150413GetPullRequestApprovalStates = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.GetPullRequestApprovalStates',
    description:
      'Gets information about the approval states for a specified pull request. Approval states only apply to pull requests that have one or more approval rules applied to them.',
    successDescription: 'Success',
  })
  .input(GetPullRequestApprovalStatesInputSchema)
  .output(GetPullRequestApprovalStatesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
