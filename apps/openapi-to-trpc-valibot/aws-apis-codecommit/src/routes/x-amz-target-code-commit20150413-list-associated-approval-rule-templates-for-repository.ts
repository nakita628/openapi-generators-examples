import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ListAssociatedApprovalRuleTemplatesForRepositoryOutputSchema,
  RepositoryNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413ListAssociatedApprovalRuleTemplatesForRepositoryRouter =
  t.router({
    postXAmzTargetCodeCommit20150413ListAssociatedApprovalRuleTemplatesForRepository: t.procedure
      .input(
        v.object({
          maxResults: v.optional(v.string()),
          nextToken: v.optional(v.string()),
          repositoryName: v.intersect([
            RepositoryNameSchema,
            v.pipe(
              v.any(),
              v.description(
                'The name of the repository for which you want to list all associated approval rule templates.',
              ),
            ),
          ]),
        }),
      )
      .output(ListAssociatedApprovalRuleTemplatesForRepositoryOutputSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
