import { initTRPC, TRPCError } from '@trpc/server'
import { PutRepositoryTriggersInputSchema, PutRepositoryTriggersOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413PutRepositoryTriggersRouter = t.router({
  postXAmzTargetCodeCommit20150413PutRepositoryTriggers: t.procedure
    .input(PutRepositoryTriggersInputSchema)
    .output(PutRepositoryTriggersOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
