import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartOnDemandReplicationRunRequestSchema,
  StartOnDemandReplicationRunResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024StartOnDemandReplicationRunRouter =
  t.router({
    postXAmzTargetAWSServerMigrationServiceV20161024StartOnDemandReplicationRun: t.procedure
      .input(Schema.toStandardSchemaV1(StartOnDemandReplicationRunRequestSchema))
      .output(Schema.toStandardSchemaV1(StartOnDemandReplicationRunResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
