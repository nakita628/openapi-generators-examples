import { os } from '@orpc/server'
import {
  UpdateApprovalRuleTemplateDescriptionInputSchema,
  UpdateApprovalRuleTemplateDescriptionOutputSchema,
} from '../components'

export const postXAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateDescription = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.UpdateApprovalRuleTemplateDescription',
    description: 'Updates the description for a specified approval rule template.',
    successDescription: 'Success',
  })
  .input(UpdateApprovalRuleTemplateDescriptionInputSchema)
  .output(UpdateApprovalRuleTemplateDescriptionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
