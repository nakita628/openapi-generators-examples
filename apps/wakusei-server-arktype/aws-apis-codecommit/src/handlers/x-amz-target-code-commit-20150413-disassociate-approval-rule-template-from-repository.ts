import { os } from '@orpc/server'
import { DisassociateApprovalRuleTemplateFromRepositoryInputSchema } from '../components'

export const postXAmzTargetCodeCommit20150413DisassociateApprovalRuleTemplateFromRepository = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.DisassociateApprovalRuleTemplateFromRepository',
    description:
      'Removes the association between a template and a repository so that approval rules based on the template are not automatically created when pull requests are created in the specified repository. This does not delete any approval rules previously created for pull requests through the template association.',
    successDescription: 'Success',
  })
  .input(DisassociateApprovalRuleTemplateFromRepositoryInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
