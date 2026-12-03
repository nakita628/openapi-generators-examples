import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CancelExportTaskRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328CancelExportTaskRouter = t.router({
  postXAmzTargetLogs20140328CancelExportTask: t.procedure
    .input(Schema.toStandardSchemaV1(CancelExportTaskRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
