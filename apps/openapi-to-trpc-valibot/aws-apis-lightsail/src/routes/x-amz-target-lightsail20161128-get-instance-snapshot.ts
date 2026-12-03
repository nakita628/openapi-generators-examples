import { initTRPC, TRPCError } from '@trpc/server'
import { GetInstanceSnapshotRequestSchema, GetInstanceSnapshotResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetInstanceSnapshotRouter = t.router({
  postXAmzTargetLightsail20161128GetInstanceSnapshot: t.procedure
    .input(GetInstanceSnapshotRequestSchema)
    .output(GetInstanceSnapshotResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
