import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateBatchImportJobRequestSchema, CreateBatchImportJobResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeCreateBatchImportJobRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeCreateBatchImportJob: t.procedure
    .input(Schema.toStandardSchemaV1(CreateBatchImportJobRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateBatchImportJobResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
