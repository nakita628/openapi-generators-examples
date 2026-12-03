import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartOnDemandAppReplicationRequestSchema,
  StartOnDemandAppReplicationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024StartOnDemandAppReplicationRouter =
  t.router({
    postXAmzTargetAWSServerMigrationServiceV20161024StartOnDemandAppReplication: t.procedure
      .input(Schema.toStandardSchemaV1(StartOnDemandAppReplicationRequestSchema))
      .output(Schema.toStandardSchemaV1(StartOnDemandAppReplicationResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
