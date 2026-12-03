import { os } from '@orpc/server'
import {
  GetApprovalRuleTemplateInputSchema,
  GetApprovalRuleTemplateOutputSchema,
} from '../components'

export const postXAmzTargetCodeCommit20150413GetApprovalRuleTemplate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.GetApprovalRuleTemplate',
    description: 'Returns information about a specified approval rule template.',
    successDescription: 'Success',
  })
  .input(GetApprovalRuleTemplateInputSchema)
  .output(GetApprovalRuleTemplateOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
