import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetAppReplicationConfigurationRequestSchema,
  GetAppReplicationConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024GetAppReplicationConfigurationRouter =
  t.router({
    postXAmzTargetAWSServerMigrationServiceV20161024GetAppReplicationConfiguration: t.procedure
      .input(GetAppReplicationConfigurationRequestSchema)
      .output(GetAppReplicationConfigurationResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
