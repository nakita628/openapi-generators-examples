import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteApprovalRuleTemplateInputSchema,
  DeleteApprovalRuleTemplateOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413DeleteApprovalRuleTemplateRouter = t.router({
  postXAmzTargetCodeCommit20150413DeleteApprovalRuleTemplate: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteApprovalRuleTemplateInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteApprovalRuleTemplateOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
