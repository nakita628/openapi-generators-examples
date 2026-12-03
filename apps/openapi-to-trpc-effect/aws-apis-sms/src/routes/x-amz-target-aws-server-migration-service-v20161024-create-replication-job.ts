import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateReplicationJobRequestSchema,
  CreateReplicationJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024CreateReplicationJobRouter = t.router({
  postXAmzTargetAWSServerMigrationServiceV20161024CreateReplicationJob: t.procedure
    .input(Schema.toStandardSchemaV1(CreateReplicationJobRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateReplicationJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
