import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateInstanceSnapshotRequestSchema,
  CreateInstanceSnapshotResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128CreateInstanceSnapshotRouter = t.router({
  postXAmzTargetLightsail20161128CreateInstanceSnapshot: t.procedure
    .input(Schema.toStandardSchemaV1(CreateInstanceSnapshotRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateInstanceSnapshotResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
