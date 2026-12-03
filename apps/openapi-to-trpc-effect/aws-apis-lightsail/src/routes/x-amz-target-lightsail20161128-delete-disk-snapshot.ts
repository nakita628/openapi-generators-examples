import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteDiskSnapshotRequestSchema, DeleteDiskSnapshotResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128DeleteDiskSnapshotRouter = t.router({
  postXAmzTargetLightsail20161128DeleteDiskSnapshot: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteDiskSnapshotRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteDiskSnapshotResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
