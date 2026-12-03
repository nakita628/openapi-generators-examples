import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  MergeBranchesByFastForwardInputSchema,
  MergeBranchesByFastForwardOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413MergeBranchesByFastForwardRouter = t.router({
  postXAmzTargetCodeCommit20150413MergeBranchesByFastForward: t.procedure
    .input(Schema.toStandardSchemaV1(MergeBranchesByFastForwardInputSchema))
    .output(Schema.toStandardSchemaV1(MergeBranchesByFastForwardOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
