import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateApplicationSnapshotRequestSchema,
  CreateApplicationSnapshotResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20180523CreateApplicationSnapshotRouter = t.router({
  postXAmzTargetKinesisAnalytics20180523CreateApplicationSnapshot: t.procedure
    .input(Schema.toStandardSchemaV1(CreateApplicationSnapshotRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateApplicationSnapshotResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
