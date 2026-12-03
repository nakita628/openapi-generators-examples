import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  MergePullRequestByThreeWayInputSchema,
  MergePullRequestByThreeWayOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413MergePullRequestByThreeWayRouter = t.router({
  postXAmzTargetCodeCommit20150413MergePullRequestByThreeWay: t.procedure
    .input(Schema.toStandardSchemaV1(MergePullRequestByThreeWayInputSchema))
    .output(Schema.toStandardSchemaV1(MergePullRequestByThreeWayOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
