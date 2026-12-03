import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CancelBatchImportJobRequestSchema, CancelBatchImportJobResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeCancelBatchImportJobRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeCancelBatchImportJob: t.procedure
    .input(Schema.toStandardSchemaV1(CancelBatchImportJobRequestSchema))
    .output(Schema.toStandardSchemaV1(CancelBatchImportJobResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
