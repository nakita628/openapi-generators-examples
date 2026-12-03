import { initTRPC, TRPCError } from '@trpc/server'
import { StopDataSourceSyncJobRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceStopDataSourceSyncJobRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceStopDataSourceSyncJob: t.procedure
    .input(StopDataSourceSyncJobRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
