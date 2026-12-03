import { initTRPC, TRPCError } from '@trpc/server'
import { GetPullRequestInputSchema, GetPullRequestOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413GetPullRequestRouter = t.router({
  postXAmzTargetCodeCommit20150413GetPullRequest: t.procedure
    .input(GetPullRequestInputSchema)
    .output(GetPullRequestOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
