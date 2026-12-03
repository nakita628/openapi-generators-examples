import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartDataSourceSyncJobRequestSchema,
  StartDataSourceSyncJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceStartDataSourceSyncJobRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceStartDataSourceSyncJob: t.procedure
    .input(Schema.toStandardSchemaV1(StartDataSourceSyncJobRequestSchema))
    .output(Schema.toStandardSchemaV1(StartDataSourceSyncJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
