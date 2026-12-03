import { os } from '@orpc/server'
import {
  BatchDisassociateApprovalRuleTemplateFromRepositoriesInputSchema,
  BatchDisassociateApprovalRuleTemplateFromRepositoriesOutputSchema,
} from '../components'

export const postXAmzTargetCodeCommit20150413BatchDisassociateApprovalRuleTemplateFromRepositories =
  os
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeCommit_20150413.BatchDisassociateApprovalRuleTemplateFromRepositories',
      description:
        'Removes the association between an approval rule template and one or more specified repositories. ',
      successDescription: 'Success',
    })
    .input(BatchDisassociateApprovalRuleTemplateFromRepositoriesInputSchema)
    .output(BatchDisassociateApprovalRuleTemplateFromRepositoriesOutputSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })
