import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetLogRecordRequestSchema, GetLogRecordResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328GetLogRecordRouter = t.router({
  postXAmzTargetLogs20140328GetLogRecord: t.procedure
    .input(Schema.toStandardSchemaV1(GetLogRecordRequestSchema))
    .output(Schema.toStandardSchemaV1(GetLogRecordResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
