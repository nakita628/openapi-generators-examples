import { initTRPC, TRPCError } from '@trpc/server'
import {
  BatchDescribeMergeConflictsInputSchema,
  BatchDescribeMergeConflictsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413BatchDescribeMergeConflictsRouter = t.router({
  postXAmzTargetCodeCommit20150413BatchDescribeMergeConflicts: t.procedure
    .input(BatchDescribeMergeConflictsInputSchema)
    .output(BatchDescribeMergeConflictsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
