import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetAutoSnapshotsRequestSchema, GetAutoSnapshotsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetAutoSnapshotsRouter = t.router({
  postXAmzTargetLightsail20161128GetAutoSnapshots: t.procedure
    .input(Schema.toStandardSchemaV1(GetAutoSnapshotsRequestSchema))
    .output(Schema.toStandardSchemaV1(GetAutoSnapshotsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
