import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateDataSourceRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceUpdateDataSourceRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceUpdateDataSource: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateDataSourceRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
