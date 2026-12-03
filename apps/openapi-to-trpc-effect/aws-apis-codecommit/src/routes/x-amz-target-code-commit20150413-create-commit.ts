import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateCommitInputSchema, CreateCommitOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413CreateCommitRouter = t.router({
  postXAmzTargetCodeCommit20150413CreateCommit: t.procedure
    .input(Schema.toStandardSchemaV1(CreateCommitInputSchema))
    .output(Schema.toStandardSchemaV1(CreateCommitOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
