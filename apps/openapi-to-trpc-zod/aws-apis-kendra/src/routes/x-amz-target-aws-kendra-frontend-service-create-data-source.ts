import { initTRPC, TRPCError } from '@trpc/server'
import { CreateDataSourceRequestSchema, CreateDataSourceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceCreateDataSourceRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceCreateDataSource: t.procedure
    .input(CreateDataSourceRequestSchema)
    .output(CreateDataSourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
