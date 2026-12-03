import { initTRPC, TRPCError } from '@trpc/server'
import { CopySnapshotRequestSchema, CopySnapshotResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128CopySnapshotRouter = t.router({
  postXAmzTargetLightsail20161128CopySnapshot: t.procedure
    .input(CopySnapshotRequestSchema)
    .output(CopySnapshotResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
