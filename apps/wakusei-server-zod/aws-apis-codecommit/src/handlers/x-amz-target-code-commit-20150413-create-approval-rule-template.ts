import { os } from '@orpc/server'
import {
  CreateApprovalRuleTemplateInputSchema,
  CreateApprovalRuleTemplateOutputSchema,
} from '../components'

export const postXAmzTargetCodeCommit20150413CreateApprovalRuleTemplate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.CreateApprovalRuleTemplate',
    description:
      'Creates a template for approval rules that can then be associated with one or more repositories in your AWS account. When you associate a template with a repository, AWS CodeCommit creates an approval rule that matches the conditions of the template for all pull requests that meet the conditions of the template. For more information, see <a>AssociateApprovalRuleTemplateWithRepository</a>.',
    successDescription: 'Success',
  })
  .input(CreateApprovalRuleTemplateInputSchema)
  .output(CreateApprovalRuleTemplateOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
