import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ApprovalRuleTemplateNameSchema,
  ListRepositoriesForApprovalRuleTemplateOutputSchema,
} from '../components'

export const postXAmzTargetCodeCommit20150413ListRepositoriesForApprovalRuleTemplate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.ListRepositoriesForApprovalRuleTemplate',
    description: 'Lists all repositories associated with the specified approval rule template.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
