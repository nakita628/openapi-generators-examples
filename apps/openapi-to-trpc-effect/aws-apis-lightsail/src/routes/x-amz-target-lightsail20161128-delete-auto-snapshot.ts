import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteAutoSnapshotRequestSchema, DeleteAutoSnapshotResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128DeleteAutoSnapshotRouter = t.router({
  postXAmzTargetLightsail20161128DeleteAutoSnapshot: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteAutoSnapshotRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteAutoSnapshotResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
