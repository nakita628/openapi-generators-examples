import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateRelationalDatabaseFromSnapshotRequestSchema,
  CreateRelationalDatabaseFromSnapshotResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128CreateRelationalDatabaseFromSnapshotRouter = t.router({
  postXAmzTargetLightsail20161128CreateRelationalDatabaseFromSnapshot: t.procedure
    .input(CreateRelationalDatabaseFromSnapshotRequestSchema)
    .output(CreateRelationalDatabaseFromSnapshotResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
