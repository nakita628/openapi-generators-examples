import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PutAppReplicationConfigurationRequestSchema,
  PutAppReplicationConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024PutAppReplicationConfigurationRouter =
  t.router({
    postXAmzTargetAWSServerMigrationServiceV20161024PutAppReplicationConfiguration: t.procedure
      .input(Schema.toStandardSchemaV1(PutAppReplicationConfigurationRequestSchema))
      .output(Schema.toStandardSchemaV1(PutAppReplicationConfigurationResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
