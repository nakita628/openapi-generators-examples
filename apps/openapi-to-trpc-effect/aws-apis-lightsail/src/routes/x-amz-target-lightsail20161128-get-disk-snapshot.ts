import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetDiskSnapshotRequestSchema, GetDiskSnapshotResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetDiskSnapshotRouter = t.router({
  postXAmzTargetLightsail20161128GetDiskSnapshot: t.procedure
    .input(Schema.toStandardSchemaV1(GetDiskSnapshotRequestSchema))
    .output(Schema.toStandardSchemaV1(GetDiskSnapshotResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
