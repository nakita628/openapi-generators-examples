import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateBranchInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413CreateBranchRouter = t.router({
  postXAmzTargetCodeCommit20150413CreateBranch: t.procedure
    .input(Schema.toStandardSchemaV1(CreateBranchInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
