import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeApplicationSnapshotRequestSchema,
  DescribeApplicationSnapshotResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20180523DescribeApplicationSnapshotRouter = t.router({
  postXAmzTargetKinesisAnalytics20180523DescribeApplicationSnapshot: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeApplicationSnapshotRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeApplicationSnapshotResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
