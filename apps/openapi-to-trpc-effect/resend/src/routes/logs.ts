import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListLogsResponseSchema, LogSchema } from '../components'

const t = initTRPC.create()

export const logsRouter = t.router({
  getLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListLogsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLogsLogId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ log_id: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(LogSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
