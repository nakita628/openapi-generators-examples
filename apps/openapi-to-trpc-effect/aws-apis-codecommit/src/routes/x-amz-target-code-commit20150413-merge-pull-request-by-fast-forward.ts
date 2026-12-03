import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  MergePullRequestByFastForwardInputSchema,
  MergePullRequestByFastForwardOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413MergePullRequestByFastForwardRouter = t.router({
  postXAmzTargetCodeCommit20150413MergePullRequestByFastForward: t.procedure
    .input(Schema.toStandardSchemaV1(MergePullRequestByFastForwardInputSchema))
    .output(Schema.toStandardSchemaV1(MergePullRequestByFastForwardOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
