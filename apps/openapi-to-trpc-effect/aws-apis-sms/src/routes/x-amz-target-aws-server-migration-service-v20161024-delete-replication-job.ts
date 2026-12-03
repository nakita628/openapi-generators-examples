import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteReplicationJobRequestSchema,
  DeleteReplicationJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024DeleteReplicationJobRouter = t.router({
  postXAmzTargetAWSServerMigrationServiceV20161024DeleteReplicationJob: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteReplicationJobRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteReplicationJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
