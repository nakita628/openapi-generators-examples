import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateDataSourceRequestSchema, CreateDataSourceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceCreateDataSourceRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceCreateDataSource: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDataSourceRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateDataSourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
