import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetRelationalDatabaseSnapshotsRequestSchema,
  GetRelationalDatabaseSnapshotsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetRelationalDatabaseSnapshotsRouter = t.router({
  postXAmzTargetLightsail20161128GetRelationalDatabaseSnapshots: t.procedure
    .input(GetRelationalDatabaseSnapshotsRequestSchema)
    .output(GetRelationalDatabaseSnapshotsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
