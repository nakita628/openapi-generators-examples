import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateRelationalDatabaseSnapshotRequestSchema,
  CreateRelationalDatabaseSnapshotResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128CreateRelationalDatabaseSnapshotRouter = t.router({
  postXAmzTargetLightsail20161128CreateRelationalDatabaseSnapshot: t.procedure
    .input(Schema.toStandardSchemaV1(CreateRelationalDatabaseSnapshotRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateRelationalDatabaseSnapshotResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
