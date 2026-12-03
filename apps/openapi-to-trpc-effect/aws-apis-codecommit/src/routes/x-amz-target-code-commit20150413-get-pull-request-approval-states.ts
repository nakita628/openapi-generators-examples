import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetPullRequestApprovalStatesInputSchema,
  GetPullRequestApprovalStatesOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413GetPullRequestApprovalStatesRouter = t.router({
  postXAmzTargetCodeCommit20150413GetPullRequestApprovalStates: t.procedure
    .input(Schema.toStandardSchemaV1(GetPullRequestApprovalStatesInputSchema))
    .output(Schema.toStandardSchemaV1(GetPullRequestApprovalStatesOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
