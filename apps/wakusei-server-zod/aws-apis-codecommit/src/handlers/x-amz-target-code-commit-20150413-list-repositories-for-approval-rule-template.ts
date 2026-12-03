import { os } from '@orpc/server'
import * as z from 'zod'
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
