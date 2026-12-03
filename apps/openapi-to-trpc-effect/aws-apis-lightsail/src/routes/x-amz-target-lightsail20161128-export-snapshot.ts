import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ExportSnapshotRequestSchema, ExportSnapshotResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128ExportSnapshotRouter = t.router({
  postXAmzTargetLightsail20161128ExportSnapshot: t.procedure
    .input(Schema.toStandardSchemaV1(ExportSnapshotRequestSchema))
    .output(Schema.toStandardSchemaV1(ExportSnapshotResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
