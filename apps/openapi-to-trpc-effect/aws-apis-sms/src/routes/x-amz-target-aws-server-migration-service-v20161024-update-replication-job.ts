import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateReplicationJobRequestSchema,
  UpdateReplicationJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024UpdateReplicationJobRouter = t.router({
  postXAmzTargetAWSServerMigrationServiceV20161024UpdateReplicationJob: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateReplicationJobRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateReplicationJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
