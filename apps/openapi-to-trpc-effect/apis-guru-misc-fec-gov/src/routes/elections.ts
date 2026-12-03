import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const electionsRouter = t.router({
  getElections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          office: Schema.Literals(['house', 'senate', 'president']),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          district: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(Schema.String),
          cycle: Schema.Number.check(Schema.isInt32()),
          sort_hide_null: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          election_full: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          sort_nulls_last: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          api_key: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('DEMO_KEY'))),
          sort_null_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          per_page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('-total_receipts'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getElectionsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          office: Schema.optionalKey(
            Schema.Array(Schema.Literals(['house', 'senate', 'president'])),
          ),
          cycle: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          district: Schema.optionalKey(Schema.Array(Schema.String)),
          zip: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          state: Schema.optionalKey(Schema.Array(Schema.String)),
          sort_hide_null: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          sort_nulls_last: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          api_key: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('DEMO_KEY'))),
          sort_null_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          per_page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          sort: Schema.Array(Schema.String).pipe(
            Schema.withDecodingDefault(Effect.succeed(['sort_order', 'district'])),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getElectionsSummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          office: Schema.Literals(['house', 'senate', 'president']),
          cycle: Schema.Number.check(Schema.isInt32()),
          district: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(Schema.String),
          api_key: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('DEMO_KEY'))),
          election_full: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
