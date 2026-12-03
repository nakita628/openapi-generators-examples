import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CopySnapshotRequestSchema, CopySnapshotResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128CopySnapshotRouter = t.router({
  postXAmzTargetLightsail20161128CopySnapshot: t.procedure
    .input(Schema.toStandardSchemaV1(CopySnapshotRequestSchema))
    .output(Schema.toStandardSchemaV1(CopySnapshotResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
