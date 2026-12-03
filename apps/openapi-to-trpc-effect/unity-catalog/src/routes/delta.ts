import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeltaCommitResponseSchema,
  DeltaCommitSchema,
  DeltaGetCommitsResponseSchema,
  DeltaGetCommitsSchema,
} from '../components'

const t = initTRPC.create()

export const deltaRouter = t.router({
  getDeltaPreviewCommits: t.procedure
    .input(Schema.toStandardSchemaV1(DeltaGetCommitsSchema))
    .output(Schema.toStandardSchemaV1(DeltaGetCommitsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeltaPreviewCommits: t.procedure
    .input(Schema.toStandardSchemaV1(DeltaCommitSchema))
    .output(Schema.toStandardSchemaV1(DeltaCommitResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
