import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartAppReplicationRequestSchema, StartAppReplicationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024StartAppReplicationRouter = t.router({
  postXAmzTargetAWSServerMigrationServiceV20161024StartAppReplication: t.procedure
    .input(Schema.toStandardSchemaV1(StartAppReplicationRequestSchema))
    .output(Schema.toStandardSchemaV1(StartAppReplicationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
