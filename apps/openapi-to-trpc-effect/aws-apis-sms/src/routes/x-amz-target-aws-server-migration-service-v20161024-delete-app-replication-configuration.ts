import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteAppReplicationConfigurationRequestSchema,
  DeleteAppReplicationConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024DeleteAppReplicationConfigurationRouter =
  t.router({
    postXAmzTargetAWSServerMigrationServiceV20161024DeleteAppReplicationConfiguration: t.procedure
      .input(Schema.toStandardSchemaV1(DeleteAppReplicationConfigurationRequestSchema))
      .output(Schema.toStandardSchemaV1(DeleteAppReplicationConfigurationResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
