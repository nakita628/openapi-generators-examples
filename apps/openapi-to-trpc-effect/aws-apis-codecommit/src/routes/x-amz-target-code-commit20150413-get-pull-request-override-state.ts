import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetPullRequestOverrideStateInputSchema,
  GetPullRequestOverrideStateOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413GetPullRequestOverrideStateRouter = t.router({
  postXAmzTargetCodeCommit20150413GetPullRequestOverrideState: t.procedure
    .input(Schema.toStandardSchemaV1(GetPullRequestOverrideStateInputSchema))
    .output(Schema.toStandardSchemaV1(GetPullRequestOverrideStateOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
