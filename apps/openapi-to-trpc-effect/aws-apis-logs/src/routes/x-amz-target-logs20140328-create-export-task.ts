import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateExportTaskRequestSchema, CreateExportTaskResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328CreateExportTaskRouter = t.router({
  postXAmzTargetLogs20140328CreateExportTask: t.procedure
    .input(Schema.toStandardSchemaV1(CreateExportTaskRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateExportTaskResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
