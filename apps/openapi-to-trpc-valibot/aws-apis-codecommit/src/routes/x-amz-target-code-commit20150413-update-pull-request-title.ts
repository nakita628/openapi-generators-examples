import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdatePullRequestTitleInputSchema,
  UpdatePullRequestTitleOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413UpdatePullRequestTitleRouter = t.router({
  postXAmzTargetCodeCommit20150413UpdatePullRequestTitle: t.procedure
    .input(UpdatePullRequestTitleInputSchema)
    .output(UpdatePullRequestTitleOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
