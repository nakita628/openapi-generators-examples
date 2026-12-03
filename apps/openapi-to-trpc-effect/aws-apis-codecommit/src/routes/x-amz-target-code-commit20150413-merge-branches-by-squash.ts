import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { MergeBranchesBySquashInputSchema, MergeBranchesBySquashOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413MergeBranchesBySquashRouter = t.router({
  postXAmzTargetCodeCommit20150413MergeBranchesBySquash: t.procedure
    .input(Schema.toStandardSchemaV1(MergeBranchesBySquashInputSchema))
    .output(Schema.toStandardSchemaV1(MergeBranchesBySquashOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
