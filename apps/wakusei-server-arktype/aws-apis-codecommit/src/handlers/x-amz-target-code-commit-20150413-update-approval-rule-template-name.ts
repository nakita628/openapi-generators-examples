import { os } from '@orpc/server'
import {
  UpdateApprovalRuleTemplateNameInputSchema,
  UpdateApprovalRuleTemplateNameOutputSchema,
} from '../components'

export const postXAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateName = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateName',
    description: 'Updates the name of a specified approval rule template.',
    successDescription: 'Success',
  })
  .input(UpdateApprovalRuleTemplateNameInputSchema)
  .output(UpdateApprovalRuleTemplateNameOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
