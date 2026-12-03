import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const communicationCostsRouter = t.router({
  getCommunicationCosts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_amount: Schema.optionalKey(Schema.String),
          max_image_number: Schema.optionalKey(Schema.String),
          sort_nulls_last: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          support_oppose_indicator: Schema.optionalKey(Schema.Array(Schema.Literals(['S', 'O']))),
          sort_hide_null: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          line_number: Schema.optionalKey(Schema.String),
          per_page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          candidate_id: Schema.optionalKey(Schema.Array(Schema.String)),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          min_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          committee_id: Schema.optionalKey(Schema.Array(Schema.String)),
          api_key: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('DEMO_KEY'))),
          min_amount: Schema.optionalKey(Schema.String),
          min_image_number: Schema.optionalKey(Schema.String),
          sort_null_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          image_number: Schema.optionalKey(Schema.Array(Schema.String)),
          sort: Schema.optionalKey(Schema.String),
          max_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationCostsAggregates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          candidate_id: Schema.optionalKey(Schema.Array(Schema.String)),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          cycle: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          support_oppose_indicator: Schema.optionalKey(Schema.Literals(['S', 'O'])),
          sort_hide_null: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          sort_nulls_last: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          committee_id: Schema.optionalKey(Schema.Array(Schema.String)),
          api_key: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('DEMO_KEY'))),
          sort_null_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          per_page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationCostsByCandidate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          office: Schema.optionalKey(Schema.Literals(['house', 'senate', 'president'])),
          candidate_id: Schema.optionalKey(Schema.Array(Schema.String)),
          cycle: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          district: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(Schema.String),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          support_oppose: Schema.optionalKey(Schema.Literals(['S', 'O'])),
          election_full: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          sort_hide_null: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          sort_nulls_last: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          api_key: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('DEMO_KEY'))),
          sort_null_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          per_page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationCostsTotalsByCandidate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          candidate_id: Schema.optionalKey(Schema.Array(Schema.String)),
          sort_nulls_last: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          cycle: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          sort_hide_null: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          election_full: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          api_key: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('DEMO_KEY'))),
          sort_null_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          per_page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
