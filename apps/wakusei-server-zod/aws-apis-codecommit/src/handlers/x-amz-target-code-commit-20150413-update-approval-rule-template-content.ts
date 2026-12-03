import { os } from '@orpc/server'
import {
  UpdateApprovalRuleTemplateContentInputSchema,
  UpdateApprovalRuleTemplateContentOutputSchema,
} from '../components'

export const postXAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateContent = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateContent',
    description:
      'Updates the content of an approval rule template. You can change the number of required approvals, the membership of the approval rule, and whether an approval pool is defined.',
    successDescription: 'Success',
  })
  .input(UpdateApprovalRuleTemplateContentInputSchema)
  .output(UpdateApprovalRuleTemplateContentOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
