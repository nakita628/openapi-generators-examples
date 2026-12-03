import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteSnapshotRequestSchema, DeleteSnapshotResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416DeleteSnapshotRouter = t.router({
  postXAmzTargetDirectoryService20150416DeleteSnapshot: t.procedure
    .input(DeleteSnapshotRequestSchema)
    .output(DeleteSnapshotResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
