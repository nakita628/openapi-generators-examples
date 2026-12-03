import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteApplicationSnapshotRequestSchema,
  DeleteApplicationSnapshotResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20180523DeleteApplicationSnapshotRouter = t.router({
  postXAmzTargetKinesisAnalytics20180523DeleteApplicationSnapshot: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteApplicationSnapshotRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteApplicationSnapshotResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
