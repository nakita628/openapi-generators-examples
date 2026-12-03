import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetExportSnapshotRecordsRequestSchema,
  GetExportSnapshotRecordsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetExportSnapshotRecordsRouter = t.router({
  postXAmzTargetLightsail20161128GetExportSnapshotRecords: t.procedure
    .input(GetExportSnapshotRecordsRequestSchema)
    .output(GetExportSnapshotRecordsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
