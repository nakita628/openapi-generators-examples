import { initTRPC, TRPCError } from '@trpc/server'
import { GetRepositoryInputSchema, GetRepositoryOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413GetRepositoryRouter = t.router({
  postXAmzTargetCodeCommit20150413GetRepository: t.procedure
    .input(GetRepositoryInputSchema)
    .output(GetRepositoryOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
