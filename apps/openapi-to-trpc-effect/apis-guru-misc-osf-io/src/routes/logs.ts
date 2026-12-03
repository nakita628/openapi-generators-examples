import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const logsRouter = t.router({
  getLogsLogId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ log_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
