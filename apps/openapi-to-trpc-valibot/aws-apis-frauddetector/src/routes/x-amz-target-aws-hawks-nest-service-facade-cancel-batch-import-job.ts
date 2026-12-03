import { initTRPC, TRPCError } from '@trpc/server'
import { CancelBatchImportJobRequestSchema, CancelBatchImportJobResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeCancelBatchImportJobRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeCancelBatchImportJob: t.procedure
    .input(CancelBatchImportJobRequestSchema)
    .output(CancelBatchImportJobResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
