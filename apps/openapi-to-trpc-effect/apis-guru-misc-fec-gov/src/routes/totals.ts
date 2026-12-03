import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const totalsRouter = t.router({
  getTotalsByEntity: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cycle: Schema.Number.check(Schema.isInt32()),
          sort_nulls_last: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          per_page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          sort_null_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          sort_hide_null: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('end_date'))),
          api_key: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('DEMO_KEY'))),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTotalsEntityType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_first_f1_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          min_receipts: Schema.optionalKey(Schema.String),
          cycle: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          filing_frequency: Schema.optionalKey(
            Schema.Array(Schema.Literals(['', 'A', 'M', 'N', 'Q', 'T', 'W', '-A', '-T'])),
          ),
          max_receipts: Schema.optionalKey(Schema.String),
          sort_hide_null: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          sort_nulls_last: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          min_last_debts_owed_by_committee: Schema.optionalKey(Schema.String),
          max_last_cash_on_hand_end_period: Schema.optionalKey(Schema.String),
          treasurer_name: Schema.optionalKey(Schema.Array(Schema.String)),
          sponsor_candidate_id: Schema.optionalKey(Schema.Array(Schema.String)),
          per_page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          max_disbursements: Schema.optionalKey(Schema.String),
          committee_state: Schema.optionalKey(Schema.Array(Schema.String)),
          committee_type: Schema.optionalKey(Schema.Array(Schema.String)),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          max_last_debts_owed_by_committee: Schema.optionalKey(Schema.String),
          committee_id: Schema.optionalKey(Schema.Array(Schema.String)),
          api_key: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('DEMO_KEY'))),
          committee_designation: Schema.optionalKey(Schema.Array(Schema.String)),
          sort_null_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          min_first_f1_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          organization_type: Schema.optionalKey(
            Schema.Array(Schema.Literals(['', 'C', 'L', 'M', 'T', 'V', 'W'])),
          ),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('-cycle'))),
          min_disbursements: Schema.optionalKey(Schema.String),
          min_last_cash_on_hand_end_period: Schema.optionalKey(Schema.String),
          entity_type: Schema.Literals([
            'presidential',
            'pac',
            'party',
            'pac-party',
            'house-senate',
            'ie-only',
          ]),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
