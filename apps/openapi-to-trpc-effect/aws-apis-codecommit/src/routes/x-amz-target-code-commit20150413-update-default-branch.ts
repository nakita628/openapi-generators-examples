import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateDefaultBranchInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413UpdateDefaultBranchRouter = t.router({
  postXAmzTargetCodeCommit20150413UpdateDefaultBranch: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateDefaultBranchInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
