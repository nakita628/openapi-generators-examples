import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdatePullRequestDescriptionInputSchema,
  UpdatePullRequestDescriptionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413UpdatePullRequestDescriptionRouter = t.router({
  postXAmzTargetCodeCommit20150413UpdatePullRequestDescription: t.procedure
    .input(Schema.toStandardSchemaV1(UpdatePullRequestDescriptionInputSchema))
    .output(Schema.toStandardSchemaV1(UpdatePullRequestDescriptionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
