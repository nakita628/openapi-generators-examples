import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetPullRequestInputSchema, GetPullRequestOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413GetPullRequestRouter = t.router({
  postXAmzTargetCodeCommit20150413GetPullRequest: t.procedure
    .input(Schema.toStandardSchemaV1(GetPullRequestInputSchema))
    .output(Schema.toStandardSchemaV1(GetPullRequestOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
