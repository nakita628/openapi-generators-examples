import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteBatchImportJobRequestSchema, DeleteBatchImportJobResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeDeleteBatchImportJobRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeDeleteBatchImportJob: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteBatchImportJobRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteBatchImportJobResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
