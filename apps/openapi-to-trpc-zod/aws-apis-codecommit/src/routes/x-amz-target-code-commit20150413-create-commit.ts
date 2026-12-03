import { initTRPC, TRPCError } from '@trpc/server'
import { CreateCommitInputSchema, CreateCommitOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413CreateCommitRouter = t.router({
  postXAmzTargetCodeCommit20150413CreateCommit: t.procedure
    .input(CreateCommitInputSchema)
    .output(CreateCommitOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
