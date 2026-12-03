import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListAssociatedApprovalRuleTemplatesForRepositoryOutputSchema,
  RepositoryNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413ListAssociatedApprovalRuleTemplatesForRepositoryRouter =
  t.router({
    postXAmzTargetCodeCommit20150413ListAssociatedApprovalRuleTemplatesForRepository: t.procedure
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
