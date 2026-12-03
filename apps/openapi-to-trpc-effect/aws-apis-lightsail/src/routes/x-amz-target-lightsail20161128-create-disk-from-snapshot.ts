import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateDiskFromSnapshotRequestSchema,
  CreateDiskFromSnapshotResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128CreateDiskFromSnapshotRouter = t.router({
  postXAmzTargetLightsail20161128CreateDiskFromSnapshot: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDiskFromSnapshotRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateDiskFromSnapshotResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
