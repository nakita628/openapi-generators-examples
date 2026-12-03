import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListBranchesOutputSchema, RepositoryNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413ListBranchesRouter = t.router({
  postXAmzTargetCodeCommit20150413ListBranches: t.procedure
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        repositoryName: z.intersection(
          RepositoryNameSchema,
          z.any().meta({ description: 'The name of the repository that contains the branches.' }),
        ),
      }),
    )
    .output(ListBranchesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
