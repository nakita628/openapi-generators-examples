import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeApplicationSnapshotRequestSchema,
  DescribeApplicationSnapshotResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20180523DescribeApplicationSnapshotRouter = t.router({
  postXAmzTargetKinesisAnalytics20180523DescribeApplicationSnapshot: t.procedure
    .input(DescribeApplicationSnapshotRequestSchema)
    .output(DescribeApplicationSnapshotResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
