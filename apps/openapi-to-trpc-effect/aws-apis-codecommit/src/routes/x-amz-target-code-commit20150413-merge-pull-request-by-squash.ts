import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  MergePullRequestBySquashInputSchema,
  MergePullRequestBySquashOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413MergePullRequestBySquashRouter = t.router({
  postXAmzTargetCodeCommit20150413MergePullRequestBySquash: t.procedure
    .input(Schema.toStandardSchemaV1(MergePullRequestBySquashInputSchema))
    .output(Schema.toStandardSchemaV1(MergePullRequestBySquashOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
