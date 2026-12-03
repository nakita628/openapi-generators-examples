import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteBatchImportJobRequestSchema, DeleteBatchImportJobResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeDeleteBatchImportJobRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeDeleteBatchImportJob: t.procedure
    .input(DeleteBatchImportJobRequestSchema)
    .output(DeleteBatchImportJobResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
