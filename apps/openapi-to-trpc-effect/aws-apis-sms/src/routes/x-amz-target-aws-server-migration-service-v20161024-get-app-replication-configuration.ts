import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetAppReplicationConfigurationRequestSchema,
  GetAppReplicationConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024GetAppReplicationConfigurationRouter =
  t.router({
    postXAmzTargetAWSServerMigrationServiceV20161024GetAppReplicationConfiguration: t.procedure
      .input(Schema.toStandardSchemaV1(GetAppReplicationConfigurationRequestSchema))
      .output(Schema.toStandardSchemaV1(GetAppReplicationConfigurationResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
