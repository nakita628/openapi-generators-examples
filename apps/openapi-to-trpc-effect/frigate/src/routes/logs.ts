import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const logsRouter = t.router({
  getLogsService: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          service: Schema.Literals(['frigate', 'nginx', 'go2rtc']),
          download: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          stream: Schema.Union([Schema.Boolean, Schema.Null]).pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          start: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          end: Schema.optionalKey(Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
