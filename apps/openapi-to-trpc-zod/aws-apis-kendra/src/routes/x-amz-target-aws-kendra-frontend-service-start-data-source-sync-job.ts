import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartDataSourceSyncJobRequestSchema,
  StartDataSourceSyncJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceStartDataSourceSyncJobRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceStartDataSourceSyncJob: t.procedure
    .input(StartDataSourceSyncJobRequestSchema)
    .output(StartDataSourceSyncJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
