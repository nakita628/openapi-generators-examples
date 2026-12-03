import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteRelationalDatabaseSnapshotRequestSchema,
  DeleteRelationalDatabaseSnapshotResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128DeleteRelationalDatabaseSnapshotRouter = t.router({
  postXAmzTargetLightsail20161128DeleteRelationalDatabaseSnapshot: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteRelationalDatabaseSnapshotRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteRelationalDatabaseSnapshotResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
