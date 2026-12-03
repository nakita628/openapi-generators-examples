import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdatePullRequestDescriptionInputSchema,
  UpdatePullRequestDescriptionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413UpdatePullRequestDescriptionRouter = t.router({
  postXAmzTargetCodeCommit20150413UpdatePullRequestDescription: t.procedure
    .input(UpdatePullRequestDescriptionInputSchema)
    .output(UpdatePullRequestDescriptionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
