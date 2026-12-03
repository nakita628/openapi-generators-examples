import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateRepositoryNameInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413UpdateRepositoryNameRouter = t.router({
  postXAmzTargetCodeCommit20150413UpdateRepositoryName: t.procedure
    .input(UpdateRepositoryNameInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
