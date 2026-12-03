import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetBranchInputSchema, GetBranchOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413GetBranchRouter = t.router({
  postXAmzTargetCodeCommit20150413GetBranch: t.procedure
    .input(Schema.toStandardSchemaV1(GetBranchInputSchema))
    .output(Schema.toStandardSchemaV1(GetBranchOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
