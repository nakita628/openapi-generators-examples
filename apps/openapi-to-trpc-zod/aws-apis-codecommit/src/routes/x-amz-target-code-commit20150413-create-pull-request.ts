import { initTRPC, TRPCError } from '@trpc/server'
import { CreatePullRequestInputSchema, CreatePullRequestOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413CreatePullRequestRouter = t.router({
  postXAmzTargetCodeCommit20150413CreatePullRequest: t.procedure
    .input(CreatePullRequestInputSchema)
    .output(CreatePullRequestOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
