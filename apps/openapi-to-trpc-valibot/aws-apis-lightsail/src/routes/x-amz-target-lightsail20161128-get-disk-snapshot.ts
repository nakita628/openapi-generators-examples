import { initTRPC, TRPCError } from '@trpc/server'
import { GetDiskSnapshotRequestSchema, GetDiskSnapshotResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetDiskSnapshotRouter = t.router({
  postXAmzTargetLightsail20161128GetDiskSnapshot: t.procedure
    .input(GetDiskSnapshotRequestSchema)
    .output(GetDiskSnapshotResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
