import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateApprovalRuleTemplateNameInputSchema,
  UpdateApprovalRuleTemplateNameOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateNameRouter = t.router({
  postXAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateName: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateApprovalRuleTemplateNameInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateApprovalRuleTemplateNameOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
