import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateApprovalRuleTemplateInputSchema,
  CreateApprovalRuleTemplateOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413CreateApprovalRuleTemplateRouter = t.router({
  postXAmzTargetCodeCommit20150413CreateApprovalRuleTemplate: t.procedure
    .input(Schema.toStandardSchemaV1(CreateApprovalRuleTemplateInputSchema))
    .output(Schema.toStandardSchemaV1(CreateApprovalRuleTemplateOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
