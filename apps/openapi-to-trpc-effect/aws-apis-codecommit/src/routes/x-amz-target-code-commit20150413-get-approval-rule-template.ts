import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetApprovalRuleTemplateInputSchema,
  GetApprovalRuleTemplateOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413GetApprovalRuleTemplateRouter = t.router({
  postXAmzTargetCodeCommit20150413GetApprovalRuleTemplate: t.procedure
    .input(Schema.toStandardSchemaV1(GetApprovalRuleTemplateInputSchema))
    .output(Schema.toStandardSchemaV1(GetApprovalRuleTemplateOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
