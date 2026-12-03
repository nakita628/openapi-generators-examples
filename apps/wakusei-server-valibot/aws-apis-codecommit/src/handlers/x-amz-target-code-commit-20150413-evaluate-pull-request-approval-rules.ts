import { os } from '@orpc/server'
import {
  EvaluatePullRequestApprovalRulesInputSchema,
  EvaluatePullRequestApprovalRulesOutputSchema,
} from '../components'

export const postXAmzTargetCodeCommit20150413EvaluatePullRequestApprovalRules = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.EvaluatePullRequestApprovalRules',
    description:
      'Evaluates whether a pull request has met all the conditions specified in its associated approval rules.',
    successDescription: 'Success',
  })
  .input(EvaluatePullRequestApprovalRulesInputSchema)
  .output(EvaluatePullRequestApprovalRulesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
