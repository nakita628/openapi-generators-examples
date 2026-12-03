import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetRelationalDatabaseSnapshotsRequestSchema,
  GetRelationalDatabaseSnapshotsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetRelationalDatabaseSnapshotsRouter = t.router({
  postXAmzTargetLightsail20161128GetRelationalDatabaseSnapshots: t.procedure
    .input(Schema.toStandardSchemaV1(GetRelationalDatabaseSnapshotsRequestSchema))
    .output(Schema.toStandardSchemaV1(GetRelationalDatabaseSnapshotsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
