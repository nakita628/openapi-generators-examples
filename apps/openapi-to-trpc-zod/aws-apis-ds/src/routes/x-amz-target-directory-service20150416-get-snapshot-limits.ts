import { initTRPC, TRPCError } from '@trpc/server'
import { GetSnapshotLimitsRequestSchema, GetSnapshotLimitsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416GetSnapshotLimitsRouter = t.router({
  postXAmzTargetDirectoryService20150416GetSnapshotLimits: t.procedure
    .input(GetSnapshotLimitsRequestSchema)
    .output(GetSnapshotLimitsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
