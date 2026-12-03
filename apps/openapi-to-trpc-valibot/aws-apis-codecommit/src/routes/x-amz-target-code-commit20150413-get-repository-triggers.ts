import { initTRPC, TRPCError } from '@trpc/server'
import { GetRepositoryTriggersInputSchema, GetRepositoryTriggersOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413GetRepositoryTriggersRouter = t.router({
  postXAmzTargetCodeCommit20150413GetRepositoryTriggers: t.procedure
    .input(GetRepositoryTriggersInputSchema)
    .output(GetRepositoryTriggersOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
