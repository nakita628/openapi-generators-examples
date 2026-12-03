import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteBranchInputSchema, DeleteBranchOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413DeleteBranchRouter = t.router({
  postXAmzTargetCodeCommit20150413DeleteBranch: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteBranchInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteBranchOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
