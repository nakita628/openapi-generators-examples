import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetExportSnapshotRecordsRequestSchema,
  GetExportSnapshotRecordsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetExportSnapshotRecordsRouter = t.router({
  postXAmzTargetLightsail20161128GetExportSnapshotRecords: t.procedure
    .input(Schema.toStandardSchemaV1(GetExportSnapshotRecordsRequestSchema))
    .output(Schema.toStandardSchemaV1(GetExportSnapshotRecordsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
