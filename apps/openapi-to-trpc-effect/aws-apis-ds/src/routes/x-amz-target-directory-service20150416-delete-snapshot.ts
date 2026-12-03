import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteSnapshotRequestSchema, DeleteSnapshotResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416DeleteSnapshotRouter = t.router({
  postXAmzTargetDirectoryService20150416DeleteSnapshot: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteSnapshotRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteSnapshotResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
