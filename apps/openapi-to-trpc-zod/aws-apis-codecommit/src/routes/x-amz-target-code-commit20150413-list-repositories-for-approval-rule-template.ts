import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ApprovalRuleTemplateNameSchema,
  ListRepositoriesForApprovalRuleTemplateOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413ListRepositoriesForApprovalRuleTemplateRouter = t.router({
  postXAmzTargetCodeCommit20150413ListRepositoriesForApprovalRuleTemplate: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        approvalRuleTemplateName: z.intersection(
          ApprovalRuleTemplateNameSchema,
          z
            .any()
            .meta({
              description:
                'The name of the approval rule template for which you want to list repositories that are associated with that template.',
            }),
        ),
      }),
    )
    .output(ListRepositoriesForApprovalRuleTemplateOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
