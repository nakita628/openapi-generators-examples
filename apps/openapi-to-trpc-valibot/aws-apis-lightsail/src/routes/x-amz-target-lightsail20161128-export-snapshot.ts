import { initTRPC, TRPCError } from '@trpc/server'
import { ExportSnapshotRequestSchema, ExportSnapshotResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128ExportSnapshotRouter = t.router({
  postXAmzTargetLightsail20161128ExportSnapshot: t.procedure
    .input(ExportSnapshotRequestSchema)
    .output(ExportSnapshotResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
