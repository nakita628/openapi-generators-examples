import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreatePullRequestInputSchema, CreatePullRequestOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413CreatePullRequestRouter = t.router({
  postXAmzTargetCodeCommit20150413CreatePullRequest: t.procedure
    .input(Schema.toStandardSchemaV1(CreatePullRequestInputSchema))
    .output(Schema.toStandardSchemaV1(CreatePullRequestOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
