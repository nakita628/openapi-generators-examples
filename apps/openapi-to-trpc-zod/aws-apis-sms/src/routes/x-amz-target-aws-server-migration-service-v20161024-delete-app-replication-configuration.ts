import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteAppReplicationConfigurationRequestSchema,
  DeleteAppReplicationConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024DeleteAppReplicationConfigurationRouter =
  t.router({
    postXAmzTargetAWSServerMigrationServiceV20161024DeleteAppReplicationConfiguration: t.procedure
      .input(DeleteAppReplicationConfigurationRequestSchema)
      .output(DeleteAppReplicationConfigurationResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
