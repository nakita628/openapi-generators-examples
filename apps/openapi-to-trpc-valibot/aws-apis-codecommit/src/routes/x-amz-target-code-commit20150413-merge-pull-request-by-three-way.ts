import { initTRPC, TRPCError } from '@trpc/server'
import {
  MergePullRequestByThreeWayInputSchema,
  MergePullRequestByThreeWayOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413MergePullRequestByThreeWayRouter = t.router({
  postXAmzTargetCodeCommit20150413MergePullRequestByThreeWay: t.procedure
    .input(MergePullRequestByThreeWayInputSchema)
    .output(MergePullRequestByThreeWayOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
