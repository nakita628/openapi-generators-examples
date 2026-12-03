import { initTRPC, TRPCError } from '@trpc/server'
import { GetInstanceSnapshotsRequestSchema, GetInstanceSnapshotsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetInstanceSnapshotsRouter = t.router({
  postXAmzTargetLightsail20161128GetInstanceSnapshots: t.procedure
    .input(GetInstanceSnapshotsRequestSchema)
    .output(GetInstanceSnapshotsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
