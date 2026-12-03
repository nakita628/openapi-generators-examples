import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StopAppReplicationRequestSchema, StopAppReplicationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024StopAppReplicationRouter = t.router({
  postXAmzTargetAWSServerMigrationServiceV20161024StopAppReplication: t.procedure
    .input(Schema.toStandardSchemaV1(StopAppReplicationRequestSchema))
    .output(Schema.toStandardSchemaV1(StopAppReplicationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
