import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteDataSourceRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceDeleteDataSourceRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceDeleteDataSource: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteDataSourceRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
