import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BatchDisassociateApprovalRuleTemplateFromRepositoriesInputSchema,
  BatchDisassociateApprovalRuleTemplateFromRepositoriesOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413BatchDisassociateApprovalRuleTemplateFromRepositoriesRouter =
  t.router({
    postXAmzTargetCodeCommit20150413BatchDisassociateApprovalRuleTemplateFromRepositories:
      t.procedure
        .input(
          Schema.toStandardSchemaV1(
            BatchDisassociateApprovalRuleTemplateFromRepositoriesInputSchema,
          ),
        )
        .output(
          Schema.toStandardSchemaV1(
            BatchDisassociateApprovalRuleTemplateFromRepositoriesOutputSchema,
          ),
        )
        .mutation(() => {
          throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
        }),
  })
