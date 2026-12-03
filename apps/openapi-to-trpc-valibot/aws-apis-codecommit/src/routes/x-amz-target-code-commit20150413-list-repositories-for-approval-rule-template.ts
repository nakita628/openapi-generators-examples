import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ApprovalRuleTemplateNameSchema,
  ListRepositoriesForApprovalRuleTemplateOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413ListRepositoriesForApprovalRuleTemplateRouter = t.router({
  postXAmzTargetCodeCommit20150413ListRepositoriesForApprovalRuleTemplate: t.procedure
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        approvalRuleTemplateName: v.intersect([
          ApprovalRuleTemplateNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the approval rule template for which you want to list repositories that are associated with that template.',
            ),
          ),
        ]),
      }),
    )
    .output(ListRepositoriesForApprovalRuleTemplateOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
