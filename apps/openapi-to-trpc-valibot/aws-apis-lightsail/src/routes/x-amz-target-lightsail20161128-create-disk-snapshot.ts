import { initTRPC, TRPCError } from '@trpc/server'
import { CreateDiskSnapshotRequestSchema, CreateDiskSnapshotResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128CreateDiskSnapshotRouter = t.router({
  postXAmzTargetLightsail20161128CreateDiskSnapshot: t.procedure
    .input(CreateDiskSnapshotRequestSchema)
    .output(CreateDiskSnapshotResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
