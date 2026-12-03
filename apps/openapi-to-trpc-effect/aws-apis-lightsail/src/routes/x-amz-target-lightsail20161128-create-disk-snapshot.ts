import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateDiskSnapshotRequestSchema, CreateDiskSnapshotResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128CreateDiskSnapshotRouter = t.router({
  postXAmzTargetLightsail20161128CreateDiskSnapshot: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDiskSnapshotRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateDiskSnapshotResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
