import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetDiskSnapshotsRequestSchema, GetDiskSnapshotsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetDiskSnapshotsRouter = t.router({
  postXAmzTargetLightsail20161128GetDiskSnapshots: t.procedure
    .input(Schema.toStandardSchemaV1(GetDiskSnapshotsRequestSchema))
    .output(Schema.toStandardSchemaV1(GetDiskSnapshotsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
