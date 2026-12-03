import { initTRPC, TRPCError } from '@trpc/server'
import { CreateBatchImportJobRequestSchema, CreateBatchImportJobResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeCreateBatchImportJobRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeCreateBatchImportJob: t.procedure
    .input(CreateBatchImportJobRequestSchema)
    .output(CreateBatchImportJobResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
