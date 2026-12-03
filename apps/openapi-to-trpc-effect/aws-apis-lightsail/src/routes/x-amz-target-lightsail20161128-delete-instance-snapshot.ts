import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteInstanceSnapshotRequestSchema,
  DeleteInstanceSnapshotResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128DeleteInstanceSnapshotRouter = t.router({
  postXAmzTargetLightsail20161128DeleteInstanceSnapshot: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteInstanceSnapshotRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteInstanceSnapshotResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
