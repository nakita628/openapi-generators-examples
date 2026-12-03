import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BatchDescribeMergeConflictsInputSchema,
  BatchDescribeMergeConflictsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413BatchDescribeMergeConflictsRouter = t.router({
  postXAmzTargetCodeCommit20150413BatchDescribeMergeConflicts: t.procedure
    .input(Schema.toStandardSchemaV1(BatchDescribeMergeConflictsInputSchema))
    .output(Schema.toStandardSchemaV1(BatchDescribeMergeConflictsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
