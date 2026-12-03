import { initTRPC, TRPCError } from '@trpc/server'
import { DisassociateApprovalRuleTemplateFromRepositoryInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413DisassociateApprovalRuleTemplateFromRepositoryRouter =
  t.router({
    postXAmzTargetCodeCommit20150413DisassociateApprovalRuleTemplateFromRepository: t.procedure
      .input(DisassociateApprovalRuleTemplateFromRepositoryInputSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
