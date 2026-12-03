import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateApplicationSnapshotRequestSchema,
  CreateApplicationSnapshotResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20180523CreateApplicationSnapshotRouter = t.router({
  postXAmzTargetKinesisAnalytics20180523CreateApplicationSnapshot: t.procedure
    .input(CreateApplicationSnapshotRequestSchema)
    .output(CreateApplicationSnapshotResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
