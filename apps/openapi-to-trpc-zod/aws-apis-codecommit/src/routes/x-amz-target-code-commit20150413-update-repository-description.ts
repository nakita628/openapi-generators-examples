import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateRepositoryDescriptionInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413UpdateRepositoryDescriptionRouter = t.router({
  postXAmzTargetCodeCommit20150413UpdateRepositoryDescription: t.procedure
    .input(UpdateRepositoryDescriptionInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
