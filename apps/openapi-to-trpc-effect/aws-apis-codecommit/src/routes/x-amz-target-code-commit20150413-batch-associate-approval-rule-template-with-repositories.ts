import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BatchAssociateApprovalRuleTemplateWithRepositoriesInputSchema,
  BatchAssociateApprovalRuleTemplateWithRepositoriesOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413BatchAssociateApprovalRuleTemplateWithRepositoriesRouter =
  t.router({
    postXAmzTargetCodeCommit20150413BatchAssociateApprovalRuleTemplateWithRepositories: t.procedure
      .input(
        Schema.toStandardSchemaV1(BatchAssociateApprovalRuleTemplateWithRepositoriesInputSchema),
      )
      .output(
        Schema.toStandardSchemaV1(BatchAssociateApprovalRuleTemplateWithRepositoriesOutputSchema),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
