import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetInstanceSnapshotRequestSchema, GetInstanceSnapshotResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetInstanceSnapshotRouter = t.router({
  postXAmzTargetLightsail20161128GetInstanceSnapshot: t.procedure
    .input(Schema.toStandardSchemaV1(GetInstanceSnapshotRequestSchema))
    .output(Schema.toStandardSchemaV1(GetInstanceSnapshotResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
