import { initTRPC, TRPCError } from '@trpc/server'
import {
  BatchDisassociateApprovalRuleTemplateFromRepositoriesInputSchema,
  BatchDisassociateApprovalRuleTemplateFromRepositoriesOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413BatchDisassociateApprovalRuleTemplateFromRepositoriesRouter =
  t.router({
    postXAmzTargetCodeCommit20150413BatchDisassociateApprovalRuleTemplateFromRepositories:
      t.procedure
        .input(BatchDisassociateApprovalRuleTemplateFromRepositoriesInputSchema)
        .output(BatchDisassociateApprovalRuleTemplateFromRepositoriesOutputSchema)
        .mutation(() => {
          throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
        }),
  })
