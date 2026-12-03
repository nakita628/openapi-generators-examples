import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateDataSourceRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceUpdateDataSourceRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceUpdateDataSource: t.procedure
    .input(UpdateDataSourceRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
