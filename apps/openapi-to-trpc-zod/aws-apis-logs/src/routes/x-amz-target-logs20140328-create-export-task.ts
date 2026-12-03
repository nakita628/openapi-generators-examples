import { initTRPC, TRPCError } from '@trpc/server'
import { CreateExportTaskRequestSchema, CreateExportTaskResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328CreateExportTaskRouter = t.router({
  postXAmzTargetLogs20140328CreateExportTask: t.procedure
    .input(CreateExportTaskRequestSchema)
    .output(CreateExportTaskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
