import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListBranchesOutputSchema, RepositoryNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413ListBranchesRouter = t.router({
  postXAmzTargetCodeCommit20150413ListBranches: t.procedure
    .input(
      v.object({
        nextToken: v.optional(v.string()),
        repositoryName: v.intersect([
          RepositoryNameSchema,
          v.pipe(v.any(), v.description('The name of the repository that contains the branches.')),
        ]),
      }),
    )
    .output(ListBranchesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
