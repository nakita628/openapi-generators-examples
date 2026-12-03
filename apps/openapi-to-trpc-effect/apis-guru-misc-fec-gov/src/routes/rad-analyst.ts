import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const radAnalystRouter = t.router({
  getRadAnalyst: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          min_assignment_update_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          max_assignment_update_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          analyst_short_id: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          email: Schema.optionalKey(Schema.Array(Schema.String)),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          sort_nulls_last: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          title: Schema.optionalKey(Schema.Array(Schema.String)),
          sort_hide_null: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          committee_id: Schema.optionalKey(Schema.Array(Schema.String)),
          name: Schema.optionalKey(Schema.Array(Schema.String)),
          telephone_ext: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          api_key: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('DEMO_KEY'))),
          analyst_id: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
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
