import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ListAssociatedApprovalRuleTemplatesForRepositoryOutputSchema,
  RepositoryNameSchema,
} from '../components'

export const postXAmzTargetCodeCommit20150413ListAssociatedApprovalRuleTemplatesForRepository = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.ListAssociatedApprovalRuleTemplatesForRepository',
    description:
      'Lists all approval rule templates that are associated with a specified repository.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      repositoryName: z.intersection(
        RepositoryNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the repository for which you want to list all associated approval rule templates.',
          }),
      ),
    }),
  )
  .output(ListAssociatedApprovalRuleTemplatesForRepositoryOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
