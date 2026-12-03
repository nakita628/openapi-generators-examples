import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdatePullRequestStatusInputSchema,
  UpdatePullRequestStatusOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413UpdatePullRequestStatusRouter = t.router({
  postXAmzTargetCodeCommit20150413UpdatePullRequestStatus: t.procedure
    .input(Schema.toStandardSchemaV1(UpdatePullRequestStatusInputSchema))
    .output(Schema.toStandardSchemaV1(UpdatePullRequestStatusOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
