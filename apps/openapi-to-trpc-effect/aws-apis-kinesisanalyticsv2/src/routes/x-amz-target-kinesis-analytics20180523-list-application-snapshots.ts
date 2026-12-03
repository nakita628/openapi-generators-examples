import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListApplicationSnapshotsRequestSchema,
  ListApplicationSnapshotsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20180523ListApplicationSnapshotsRouter = t.router({
  postXAmzTargetKinesisAnalytics20180523ListApplicationSnapshots: t.procedure
    .input(Schema.toStandardSchemaV1(ListApplicationSnapshotsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListApplicationSnapshotsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
