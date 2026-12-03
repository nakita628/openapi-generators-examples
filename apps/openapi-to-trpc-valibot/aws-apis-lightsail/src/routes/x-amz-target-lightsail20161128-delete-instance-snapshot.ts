import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteInstanceSnapshotRequestSchema,
  DeleteInstanceSnapshotResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128DeleteInstanceSnapshotRouter = t.router({
  postXAmzTargetLightsail20161128DeleteInstanceSnapshot: t.procedure
    .input(DeleteInstanceSnapshotRequestSchema)
    .output(DeleteInstanceSnapshotResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
