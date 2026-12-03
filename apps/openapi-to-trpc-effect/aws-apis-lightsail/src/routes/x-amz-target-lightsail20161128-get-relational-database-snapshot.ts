import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetRelationalDatabaseSnapshotRequestSchema,
  GetRelationalDatabaseSnapshotResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetRelationalDatabaseSnapshotRouter = t.router({
  postXAmzTargetLightsail20161128GetRelationalDatabaseSnapshot: t.procedure
    .input(Schema.toStandardSchemaV1(GetRelationalDatabaseSnapshotRequestSchema))
    .output(Schema.toStandardSchemaV1(GetRelationalDatabaseSnapshotResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
