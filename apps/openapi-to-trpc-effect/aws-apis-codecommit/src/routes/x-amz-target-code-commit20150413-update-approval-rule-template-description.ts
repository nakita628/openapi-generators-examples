import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateApprovalRuleTemplateDescriptionInputSchema,
  UpdateApprovalRuleTemplateDescriptionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateDescriptionRouter = t.router({
  postXAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateDescription: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateApprovalRuleTemplateDescriptionInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateApprovalRuleTemplateDescriptionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
