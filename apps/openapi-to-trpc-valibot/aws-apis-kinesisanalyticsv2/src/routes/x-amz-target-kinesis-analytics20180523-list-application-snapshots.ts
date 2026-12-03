import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListApplicationSnapshotsRequestSchema,
  ListApplicationSnapshotsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20180523ListApplicationSnapshotsRouter = t.router({
  postXAmzTargetKinesisAnalytics20180523ListApplicationSnapshots: t.procedure
    .input(ListApplicationSnapshotsRequestSchema)
    .output(ListApplicationSnapshotsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
