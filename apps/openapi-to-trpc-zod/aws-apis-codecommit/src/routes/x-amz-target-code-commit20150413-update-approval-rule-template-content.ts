import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateApprovalRuleTemplateContentInputSchema,
  UpdateApprovalRuleTemplateContentOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateContentRouter = t.router({
  postXAmzTargetCodeCommit20150413UpdateApprovalRuleTemplateContent: t.procedure
    .input(UpdateApprovalRuleTemplateContentInputSchema)
    .output(UpdateApprovalRuleTemplateContentOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
