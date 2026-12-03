import { os } from '@orpc/server'
import {
  BatchAssociateApprovalRuleTemplateWithRepositoriesInputSchema,
  BatchAssociateApprovalRuleTemplateWithRepositoriesOutputSchema,
} from '../components'

export const postXAmzTargetCodeCommit20150413BatchAssociateApprovalRuleTemplateWithRepositories = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.BatchAssociateApprovalRuleTemplateWithRepositories',
    description:
      'Creates an association between an approval rule template and one or more specified repositories. ',
    successDescription: 'Success',
  })
  .input(BatchAssociateApprovalRuleTemplateWithRepositoriesInputSchema)
  .output(BatchAssociateApprovalRuleTemplateWithRepositoriesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
