import { os } from '@orpc/server'
import {
  UpdatePullRequestApprovalRuleContentInputSchema,
  UpdatePullRequestApprovalRuleContentOutputSchema,
} from '../components'

export const postXAmzTargetCodeCommit20150413UpdatePullRequestApprovalRuleContent = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.UpdatePullRequestApprovalRuleContent',
    description:
      'Updates the structure of an approval rule created specifically for a pull request. For example, you can change the number of required approvers and the approval pool for approvers. ',
    successDescription: 'Success',
  })
  .input(UpdatePullRequestApprovalRuleContentInputSchema)
  .output(UpdatePullRequestApprovalRuleContentOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
