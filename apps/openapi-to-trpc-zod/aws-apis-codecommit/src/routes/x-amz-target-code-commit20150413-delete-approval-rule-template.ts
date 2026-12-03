import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteApprovalRuleTemplateInputSchema,
  DeleteApprovalRuleTemplateOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413DeleteApprovalRuleTemplateRouter = t.router({
  postXAmzTargetCodeCommit20150413DeleteApprovalRuleTemplate: t.procedure
    .input(DeleteApprovalRuleTemplateInputSchema)
    .output(DeleteApprovalRuleTemplateOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
