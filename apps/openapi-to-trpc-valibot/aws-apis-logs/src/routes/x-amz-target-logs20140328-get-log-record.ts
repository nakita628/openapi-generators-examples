import { initTRPC, TRPCError } from '@trpc/server'
import { GetLogRecordRequestSchema, GetLogRecordResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328GetLogRecordRouter = t.router({
  postXAmzTargetLogs20140328GetLogRecord: t.procedure
    .input(GetLogRecordRequestSchema)
    .output(GetLogRecordResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
