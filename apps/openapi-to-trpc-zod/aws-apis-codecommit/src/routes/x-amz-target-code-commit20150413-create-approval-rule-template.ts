import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateApprovalRuleTemplateInputSchema,
  CreateApprovalRuleTemplateOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413CreateApprovalRuleTemplateRouter = t.router({
  postXAmzTargetCodeCommit20150413CreateApprovalRuleTemplate: t.procedure
    .input(CreateApprovalRuleTemplateInputSchema)
    .output(CreateApprovalRuleTemplateOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
