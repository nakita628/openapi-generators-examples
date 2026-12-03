import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AssociateApprovalRuleTemplateWithRepositoryInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413AssociateApprovalRuleTemplateWithRepositoryRouter =
  t.router({
    postXAmzTargetCodeCommit20150413AssociateApprovalRuleTemplateWithRepository: t.procedure
      .input(Schema.toStandardSchemaV1(AssociateApprovalRuleTemplateWithRepositoryInputSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
