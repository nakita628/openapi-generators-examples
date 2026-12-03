import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdatePullRequestTitleInputSchema,
  UpdatePullRequestTitleOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413UpdatePullRequestTitleRouter = t.router({
  postXAmzTargetCodeCommit20150413UpdatePullRequestTitle: t.procedure
    .input(Schema.toStandardSchemaV1(UpdatePullRequestTitleInputSchema))
    .output(Schema.toStandardSchemaV1(UpdatePullRequestTitleOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
