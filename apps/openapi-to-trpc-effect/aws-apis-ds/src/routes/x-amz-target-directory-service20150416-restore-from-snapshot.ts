import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RestoreFromSnapshotRequestSchema, RestoreFromSnapshotResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416RestoreFromSnapshotRouter = t.router({
  postXAmzTargetDirectoryService20150416RestoreFromSnapshot: t.procedure
    .input(Schema.toStandardSchemaV1(RestoreFromSnapshotRequestSchema))
    .output(Schema.toStandardSchemaV1(RestoreFromSnapshotResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
