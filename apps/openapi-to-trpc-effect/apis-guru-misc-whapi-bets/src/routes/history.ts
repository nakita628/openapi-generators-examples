import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { BetHistoryResponseSchema } from '../components'

const t = initTRPC.create()

export const historyRouter = t.router({
  getHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dateFrom: Schema.String.check(
            Schema.isPattern(/^(\\d{4})-(\\d{2})-(\\d{2})T(\\d{2}):(\\d{2}):(\\d{2})$/),
          ),
          dateTo: Schema.String.check(
            Schema.isPattern(/^(\\d{4})-(\\d{2})-(\\d{2})T(\\d{2}):(\\d{2}):(\\d{2})$/),
          ),
          fields: Schema.optionalKey(Schema.Array(Schema.String)),
          include: Schema.optionalKey(Schema.Array(Schema.String)),
          exclude: Schema.optionalKey(Schema.Array(Schema.String)),
          page: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))),
          pageSize: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('transDateTime,asc'))),
          settled: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BetHistoryResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
