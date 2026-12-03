import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteRelationalDatabaseSnapshotRequestSchema,
  DeleteRelationalDatabaseSnapshotResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128DeleteRelationalDatabaseSnapshotRouter = t.router({
  postXAmzTargetLightsail20161128DeleteRelationalDatabaseSnapshot: t.procedure
    .input(DeleteRelationalDatabaseSnapshotRequestSchema)
    .output(DeleteRelationalDatabaseSnapshotResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
