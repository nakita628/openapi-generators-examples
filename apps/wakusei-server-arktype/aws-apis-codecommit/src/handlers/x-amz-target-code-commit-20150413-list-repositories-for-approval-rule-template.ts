import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ApprovalRuleTemplateNameSchema,
  ListRepositoriesForApprovalRuleTemplateOutputSchema,
} from '../components'

export const postXAmzTargetCodeCommit20150413ListRepositoriesForApprovalRuleTemplate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.ListRepositoriesForApprovalRuleTemplate',
    description: 'Lists all repositories associated with the specified approval rule template.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      approvalRuleTemplateName: type(ApprovalRuleTemplateNameSchema).and(
        type('unknown').describe(
          'The name of the approval rule template for which you want to list repositories that are associated with that template.',
        ),
      ),
    }),
  )
  .output(ListRepositoriesForApprovalRuleTemplateOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
