import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const filingsRouter = t.router({
  getFilings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          office: Schema.optionalKey(Schema.Array(Schema.Literals(['', 'H', 'S', 'P']))),
          file_number: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          form_category: Schema.optionalKey(Schema.Array(Schema.String)),
          cycle: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          district: Schema.optionalKey(Schema.Array(Schema.String)),
          document_type: Schema.optionalKey(Schema.Array(Schema.String)),
          sort_hide_null: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          state: Schema.optionalKey(Schema.Array(Schema.String)),
          amendment_indicator: Schema.optionalKey(
            Schema.Array(Schema.Literals(['', 'N', 'A', 'T', 'C', 'M', 'S'])),
          ),
          sort_nulls_last: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          is_amended: Schema.optionalKey(Schema.Boolean),
          filer_type: Schema.optionalKey(Schema.Literals(['e-file', 'paper'])),
          max_receipt_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          per_page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          primary_general_indicator: Schema.optionalKey(Schema.Array(Schema.String)),
          request_type: Schema.optionalKey(Schema.Array(Schema.String)),
          report_year: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          form_type: Schema.optionalKey(Schema.Array(Schema.String)),
          candidate_id: Schema.optionalKey(Schema.Array(Schema.String)),
          committee_type: Schema.optionalKey(Schema.String),
          beginning_image_number: Schema.optionalKey(Schema.Array(Schema.String)),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          sort: Schema.Array(Schema.String).pipe(
            Schema.withDecodingDefault(Effect.succeed(['-receipt_date'])),
          ),
          committee_id: Schema.optionalKey(Schema.Array(Schema.String)),
          api_key: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('DEMO_KEY'))),
          min_receipt_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          sort_null_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          q_filer: Schema.optionalKey(Schema.Array(Schema.String)),
          report_type: Schema.optionalKey(Schema.Array(Schema.String)),
          party: Schema.optionalKey(Schema.Array(Schema.String)),
          most_recent: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
