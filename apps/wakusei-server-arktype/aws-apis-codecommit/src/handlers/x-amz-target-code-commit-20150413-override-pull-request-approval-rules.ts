import { os } from '@orpc/server'
import { OverridePullRequestApprovalRulesInputSchema } from '../components'

export const postXAmzTargetCodeCommit20150413OverridePullRequestApprovalRules = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.OverridePullRequestApprovalRules',
    description:
      'Sets aside (overrides) all approval rule requirements for a specified pull request.',
    successDescription: 'Success',
  })
  .input(OverridePullRequestApprovalRulesInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
