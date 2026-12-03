import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateApprovalRuleTemplateContentInputSchema,
  UpdateApprovalRuleTemplateContentOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateContentRouter = t.router({
  postXAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateContent: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateApprovalRuleTemplateContentInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateApprovalRuleTemplateContentOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
