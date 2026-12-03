import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const reportsRouter = t.router({
  getReportsEntityType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          min_debts_owed_amount: Schema.optionalKey(Schema.String),
          max_debts_owed_expenditures: Schema.optionalKey(Schema.String),
          sort_hide_null: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          year: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          max_cash_on_hand_end_period_amount: Schema.optionalKey(Schema.String),
          filer_type: Schema.optionalKey(Schema.Literals(['e-file', 'paper'])),
          max_party_coordinated_expenditures: Schema.optionalKey(Schema.String),
          q_spender: Schema.optionalKey(Schema.Array(Schema.String)),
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
          max_independent_expenditures: Schema.optionalKey(Schema.String),
          min_party_coordinated_expenditures: Schema.optionalKey(Schema.String),
          committee_type: Schema.optionalKey(Schema.Array(Schema.String)),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          min_total_contributions: Schema.optionalKey(Schema.String),
          api_key: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('DEMO_KEY'))),
          min_cash_on_hand_end_period_amount: Schema.optionalKey(Schema.String),
          min_receipt_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          sort_null_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          min_independent_expenditures: Schema.optionalKey(Schema.String),
          q_filer: Schema.optionalKey(Schema.Array(Schema.String)),
          max_disbursements_amount: Schema.optionalKey(Schema.String),
          max_total_contributions: Schema.optionalKey(Schema.String),
          cycle: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          amendment_indicator: Schema.optionalKey(
            Schema.Array(Schema.Literals(['', 'N', 'A', 'T', 'C', 'M', 'S'])),
          ),
          sort_nulls_last: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          max_receipts_amount: Schema.optionalKey(Schema.String),
          is_amended: Schema.optionalKey(Schema.Boolean),
          min_disbursements_amount: Schema.optionalKey(Schema.String),
          min_receipts_amount: Schema.optionalKey(Schema.String),
          candidate_id: Schema.optionalKey(Schema.String),
          beginning_image_number: Schema.optionalKey(Schema.Array(Schema.String)),
          sort: Schema.Array(Schema.String).pipe(
            Schema.withDecodingDefault(Effect.succeed(['-coverage_end_date'])),
          ),
          committee_id: Schema.optionalKey(Schema.Array(Schema.String)),
          report_type: Schema.optionalKey(Schema.Array(Schema.String)),
          most_recent: Schema.optionalKey(Schema.Boolean),
          entity_type: Schema.Literals(['presidential', 'pac-party', 'house-senate', 'ie-only']),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
