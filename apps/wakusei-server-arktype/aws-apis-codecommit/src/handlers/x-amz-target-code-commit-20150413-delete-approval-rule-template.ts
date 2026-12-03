import { os } from '@orpc/server'
import {
  DeleteApprovalRuleTemplateInputSchema,
  DeleteApprovalRuleTemplateOutputSchema,
} from '../components'

export const postXAmzTargetCodeCommit20150413DeleteApprovalRuleTemplate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.DeleteApprovalRuleTemplate',
    description:
      'Deletes a specified approval rule template. Deleting a template does not remove approval rules on pull requests already created with the template.',
    successDescription: 'Success',
  })
  .input(DeleteApprovalRuleTemplateInputSchema)
  .output(DeleteApprovalRuleTemplateOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
