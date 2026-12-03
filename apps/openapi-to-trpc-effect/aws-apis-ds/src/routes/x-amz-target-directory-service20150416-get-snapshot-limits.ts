import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetSnapshotLimitsRequestSchema, GetSnapshotLimitsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416GetSnapshotLimitsRouter = t.router({
  postXAmzTargetDirectoryService20150416GetSnapshotLimits: t.procedure
    .input(Schema.toStandardSchemaV1(GetSnapshotLimitsRequestSchema))
    .output(Schema.toStandardSchemaV1(GetSnapshotLimitsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
