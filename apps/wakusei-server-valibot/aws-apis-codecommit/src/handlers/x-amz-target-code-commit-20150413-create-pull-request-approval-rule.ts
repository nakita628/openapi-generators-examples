import { os } from '@orpc/server'
import {
  CreatePullRequestApprovalRuleInputSchema,
  CreatePullRequestApprovalRuleOutputSchema,
} from '../components'

export const postXAmzTargetCodeCommit20150413CreatePullRequestApprovalRule = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.CreatePullRequestApprovalRule',
    description: 'Creates an approval rule for a pull request.',
    successDescription: 'Success',
  })
  .input(CreatePullRequestApprovalRuleInputSchema)
  .output(CreatePullRequestApprovalRuleOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
