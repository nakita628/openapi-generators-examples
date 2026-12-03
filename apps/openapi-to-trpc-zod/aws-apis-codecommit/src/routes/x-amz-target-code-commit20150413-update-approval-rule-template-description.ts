import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateApprovalRuleTemplateDescriptionInputSchema,
  UpdateApprovalRuleTemplateDescriptionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateDescriptionRouter = t.router({
  postXAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateDescription: t.procedure
    .input(UpdateApprovalRuleTemplateDescriptionInputSchema)
    .output(UpdateApprovalRuleTemplateDescriptionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
