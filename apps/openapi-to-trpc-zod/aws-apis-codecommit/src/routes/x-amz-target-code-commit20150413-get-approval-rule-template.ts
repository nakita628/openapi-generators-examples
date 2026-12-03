import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetApprovalRuleTemplateInputSchema,
  GetApprovalRuleTemplateOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413GetApprovalRuleTemplateRouter = t.router({
  postXAmzTargetCodeCommit20150413GetApprovalRuleTemplate: t.procedure
    .input(GetApprovalRuleTemplateInputSchema)
    .output(GetApprovalRuleTemplateOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
