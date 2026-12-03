import { initTRPC, TRPCError } from '@trpc/server'
import { RestoreFromSnapshotRequestSchema, RestoreFromSnapshotResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416RestoreFromSnapshotRouter = t.router({
  postXAmzTargetDirectoryService20150416RestoreFromSnapshot: t.procedure
    .input(RestoreFromSnapshotRequestSchema)
    .output(RestoreFromSnapshotResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
