import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetCommitInputSchema, GetCommitOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413GetCommitRouter = t.router({
  postXAmzTargetCodeCommit20150413GetCommit: t.procedure
    .input(Schema.toStandardSchemaV1(GetCommitInputSchema))
    .output(Schema.toStandardSchemaV1(GetCommitOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
