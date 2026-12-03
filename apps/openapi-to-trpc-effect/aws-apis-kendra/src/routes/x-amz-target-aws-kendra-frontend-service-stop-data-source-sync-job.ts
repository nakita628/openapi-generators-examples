import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StopDataSourceSyncJobRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceStopDataSourceSyncJobRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceStopDataSourceSyncJob: t.procedure
    .input(Schema.toStandardSchemaV1(StopDataSourceSyncJobRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
