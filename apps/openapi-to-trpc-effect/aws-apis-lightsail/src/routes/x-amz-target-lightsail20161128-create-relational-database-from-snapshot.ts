import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateRelationalDatabaseFromSnapshotRequestSchema,
  CreateRelationalDatabaseFromSnapshotResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128CreateRelationalDatabaseFromSnapshotRouter = t.router({
  postXAmzTargetLightsail20161128CreateRelationalDatabaseFromSnapshot: t.procedure
    .input(Schema.toStandardSchemaV1(CreateRelationalDatabaseFromSnapshotRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateRelationalDatabaseFromSnapshotResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
