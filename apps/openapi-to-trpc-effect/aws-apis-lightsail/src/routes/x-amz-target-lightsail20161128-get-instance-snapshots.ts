import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetInstanceSnapshotsRequestSchema, GetInstanceSnapshotsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetInstanceSnapshotsRouter = t.router({
  postXAmzTargetLightsail20161128GetInstanceSnapshots: t.procedure
    .input(Schema.toStandardSchemaV1(GetInstanceSnapshotsRequestSchema))
    .output(Schema.toStandardSchemaV1(GetInstanceSnapshotsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
