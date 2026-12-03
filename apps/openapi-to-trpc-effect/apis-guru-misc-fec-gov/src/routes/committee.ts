import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const committeeRouter = t.router({
  getCommitteeCommitteeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          designation: Schema.optionalKey(
            Schema.Array(Schema.Literals(['', 'A', 'J', 'P', 'U', 'B', 'D'])),
          ),
          committee_type: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                '',
                'C',
                'D',
                'E',
                'H',
                'I',
                'N',
                'O',
                'P',
                'Q',
                'S',
                'U',
                'V',
                'W',
                'X',
                'Y',
                'Z',
              ]),
            ),
          ),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          filing_frequency: Schema.optionalKey(
            Schema.Array(Schema.Literals(['', 'A', 'M', 'N', 'Q', 'T', 'W', '-A', '-T'])),
          ),
          cycle: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          sort_hide_null: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          year: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          sort_nulls_last: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          api_key: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('DEMO_KEY'))),
          sort_null_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          per_page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          organization_type: Schema.optionalKey(
            Schema.Array(Schema.Literals(['', 'C', 'L', 'M', 'T', 'V', 'W'])),
          ),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('name'))),
          committee_id: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeCommitteeIdCandidates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          office: Schema.optionalKey(Schema.Array(Schema.Literals(['', 'H', 'S', 'P']))),
          candidate_status: Schema.optionalKey(
            Schema.Array(Schema.Literals(['', 'C', 'F', 'N', 'P'])),
          ),
          cycle: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          sort_nulls_last: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          state: Schema.optionalKey(Schema.Array(Schema.String)),
          district: Schema.optionalKey(Schema.Array(Schema.String)),
          year: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.Array(Schema.String)),
          sort_hide_null: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          federal_funds_flag: Schema.optionalKey(Schema.Boolean),
          per_page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('name'))),
          has_raised_funds: Schema.optionalKey(Schema.Boolean),
          election_year: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          api_key: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('DEMO_KEY'))),
          sort_null_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          incumbent_challenge: Schema.optionalKey(
            Schema.Array(Schema.Literals(['', 'I', 'C', 'O'])),
          ),
          party: Schema.optionalKey(Schema.Array(Schema.String)),
          committee_id: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeCommitteeIdCandidatesHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('DEMO_KEY'))),
          sort_nulls_last: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          per_page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          sort_null_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          sort_hide_null: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('-two_year_period'))),
          election_full: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          committee_id: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeCommitteeIdCandidatesHistoryCycle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('DEMO_KEY'))),
          sort_nulls_last: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          per_page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          sort_null_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          sort_hide_null: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('-two_year_period'))),
          election_full: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          committee_id: Schema.String,
          cycle: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeCommitteeIdFilings: t.procedure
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
          committee_type: Schema.optionalKey(Schema.String),
          beginning_image_number: Schema.optionalKey(Schema.Array(Schema.String)),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          sort: Schema.Array(Schema.String).pipe(
            Schema.withDecodingDefault(Effect.succeed(['-receipt_date'])),
          ),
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
          committee_id: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeCommitteeIdHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          designation: Schema.optionalKey(
            Schema.Array(Schema.Literals(['', 'A', 'J', 'P', 'U', 'B', 'D'])),
          ),
          sort_nulls_last: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          sort_hide_null: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          election_full: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          api_key: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('DEMO_KEY'))),
          sort_null_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          per_page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('-cycle'))),
          committee_id: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeCommitteeIdHistoryCycle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          designation: Schema.optionalKey(
            Schema.Array(Schema.Literals(['', 'A', 'J', 'P', 'U', 'B', 'D'])),
          ),
          sort_nulls_last: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          sort_hide_null: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          election_full: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          api_key: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('DEMO_KEY'))),
          sort_null_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          per_page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('-cycle'))),
          committee_id: Schema.String,
          cycle: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeCommitteeIdReports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          min_debts_owed_amount: Schema.optionalKey(Schema.String),
          max_disbursements_amount: Schema.optionalKey(Schema.String),
          max_total_contributions: Schema.optionalKey(Schema.String),
          max_debts_owed_expenditures: Schema.optionalKey(Schema.String),
          cycle: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          sort_nulls_last: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          sort_hide_null: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          year: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          max_receipts_amount: Schema.optionalKey(Schema.String),
          max_cash_on_hand_end_period_amount: Schema.optionalKey(Schema.String),
          is_amended: Schema.optionalKey(Schema.Boolean),
          min_disbursements_amount: Schema.optionalKey(Schema.String),
          max_party_coordinated_expenditures: Schema.optionalKey(Schema.String),
          per_page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          max_independent_expenditures: Schema.optionalKey(Schema.String),
          min_receipts_amount: Schema.optionalKey(Schema.String),
          min_party_coordinated_expenditures: Schema.optionalKey(Schema.String),
          candidate_id: Schema.optionalKey(Schema.String),
          beginning_image_number: Schema.optionalKey(Schema.Array(Schema.String)),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          type: Schema.optionalKey(Schema.Array(Schema.String)),
          sort: Schema.Array(Schema.String).pipe(
            Schema.withDecodingDefault(Effect.succeed(['-coverage_end_date'])),
          ),
          min_total_contributions: Schema.optionalKey(Schema.String),
          api_key: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('DEMO_KEY'))),
          min_cash_on_hand_end_period_amount: Schema.optionalKey(Schema.String),
          sort_null_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          min_independent_expenditures: Schema.optionalKey(Schema.String),
          report_type: Schema.optionalKey(Schema.Array(Schema.String)),
          committee_id: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeCommitteeIdTotals: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cycle: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          sort_nulls_last: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          per_page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          sort_null_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          sort_hide_null: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('-cycle'))),
          api_key: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('DEMO_KEY'))),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          committee_id: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
