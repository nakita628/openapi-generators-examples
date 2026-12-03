import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DisassociateApprovalRuleTemplateFromRepositoryInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413DisassociateApprovalRuleTemplateFromRepositoryRouter =
  t.router({
    postXAmzTargetCodeCommit20150413DisassociateApprovalRuleTemplateFromRepository: t.procedure
      .input(Schema.toStandardSchemaV1(DisassociateApprovalRuleTemplateFromRepositoryInputSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
