import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { LogResponseSchema, LogsResponseSchema } from '../components'

const t = initTRPC.create()

export const logsRouter = t.router({
  getLogsLogId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ log_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(LogResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.String,
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          page_cursor: Schema.optionalKey(Schema.String),
          begin: Schema.optionalKey(Schema.String),
          end: Schema.optionalKey(Schema.String),
          actor_id: Schema.optionalKey(Schema.String),
          actor_email: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LogsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
