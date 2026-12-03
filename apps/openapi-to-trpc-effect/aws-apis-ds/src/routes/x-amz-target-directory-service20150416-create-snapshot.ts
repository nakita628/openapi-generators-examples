import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateSnapshotRequestSchema, CreateSnapshotResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416CreateSnapshotRouter = t.router({
  postXAmzTargetDirectoryService20150416CreateSnapshot: t.procedure
    .input(Schema.toStandardSchemaV1(CreateSnapshotRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateSnapshotResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
