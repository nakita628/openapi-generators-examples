import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const candidatesRouter = t.router({
  getCandidates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          office: Schema.optionalKey(Schema.Array(Schema.Literals(['', 'H', 'S', 'P']))),
          candidate_status: Schema.optionalKey(
            Schema.Array(Schema.Literals(['', 'C', 'F', 'N', 'P'])),
          ),
          cycle: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          district: Schema.optionalKey(Schema.Array(Schema.String)),
          sort_nulls_last: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          sort_hide_null: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          year: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(Schema.Array(Schema.String)),
          name: Schema.optionalKey(Schema.Array(Schema.String)),
          is_active_candidate: Schema.optionalKey(Schema.Boolean),
          q: Schema.optionalKey(Schema.Array(Schema.String)),
          federal_funds_flag: Schema.optionalKey(Schema.Boolean),
          per_page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          candidate_id: Schema.optionalKey(Schema.Array(Schema.String)),
          min_first_file_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('name'))),
          has_raised_funds: Schema.optionalKey(Schema.Boolean),
          election_year: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          api_key: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('DEMO_KEY'))),
          incumbent_challenge: Schema.optionalKey(
            Schema.Array(Schema.Literals(['', 'I', 'C', 'O'])),
          ),
          sort_null_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          max_first_file_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          party: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCandidatesSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          office: Schema.optionalKey(Schema.Array(Schema.Literals(['', 'H', 'S', 'P']))),
          candidate_status: Schema.optionalKey(
            Schema.Array(Schema.Literals(['', 'C', 'F', 'N', 'P'])),
          ),
          cycle: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          district: Schema.optionalKey(Schema.Array(Schema.String)),
          sort_nulls_last: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          sort_hide_null: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          year: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(Schema.Array(Schema.String)),
          name: Schema.optionalKey(Schema.Array(Schema.String)),
          is_active_candidate: Schema.optionalKey(Schema.Boolean),
          q: Schema.optionalKey(Schema.Array(Schema.String)),
          federal_funds_flag: Schema.optionalKey(Schema.Boolean),
          per_page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          candidate_id: Schema.optionalKey(Schema.Array(Schema.String)),
          min_first_file_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          sort: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('name'))),
          has_raised_funds: Schema.optionalKey(Schema.Boolean),
          election_year: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          api_key: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('DEMO_KEY'))),
          incumbent_challenge: Schema.optionalKey(
            Schema.Array(Schema.Literals(['', 'I', 'C', 'O'])),
          ),
          sort_null_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          max_first_file_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          party: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCandidatesTotals: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          office: Schema.optionalKey(Schema.Array(Schema.Literals(['', 'H', 'S', 'P']))),
          min_receipts: Schema.optionalKey(Schema.String),
          cycle: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          district: Schema.optionalKey(Schema.Array(Schema.String)),
          max_receipts: Schema.optionalKey(Schema.String),
          sort_hide_null: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          state: Schema.optionalKey(Schema.Array(Schema.String)),
          max_debts_owed_by_committee: Schema.optionalKey(Schema.String),
          sort_nulls_last: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          min_debts_owed_by_committee: Schema.optionalKey(Schema.String),
          is_active_candidate: Schema.optionalKey(Schema.Boolean),
          q: Schema.optionalKey(Schema.Array(Schema.String)),
          federal_funds_flag: Schema.optionalKey(Schema.Boolean),
          per_page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          max_cash_on_hand_end_period: Schema.optionalKey(Schema.String),
          max_disbursements: Schema.optionalKey(Schema.String),
          candidate_id: Schema.optionalKey(Schema.Array(Schema.String)),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          has_raised_funds: Schema.optionalKey(Schema.Boolean),
          election_full: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          election_year: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          api_key: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('DEMO_KEY'))),
          sort_null_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          min_cash_on_hand_end_period: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          party: Schema.optionalKey(Schema.Array(Schema.String)),
          min_disbursements: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCandidatesTotalsAggregates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          office: Schema.optionalKey(Schema.Literals(['', 'H', 'S', 'P'])),
          sort_nulls_last: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          district: Schema.optionalKey(Schema.Array(Schema.String)),
          state: Schema.optionalKey(Schema.Array(Schema.String)),
          min_election_cycle: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          sort_hide_null: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          is_active_candidate: Schema.optionalKey(Schema.Boolean),
          per_page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          max_election_cycle: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          aggregate_by: Schema.optionalKey(
            Schema.Literals(['office', 'office-state', 'office-state-district', 'office-party']),
          ),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          election_year: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          election_full: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          api_key: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('DEMO_KEY'))),
          sort_null_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          sort: Schema.Array(Schema.String).pipe(
            Schema.withDecodingDefault(Effect.succeed(['-election_year'])),
          ),
          party: Schema.optionalKey(Schema.Literals(['', 'DEM', 'REP', 'OTHER'])),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCandidatesTotalsByOffice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          office: Schema.optionalKey(Schema.Literals(['', 'H', 'S', 'P'])),
          sort_nulls_last: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          min_election_cycle: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          sort_hide_null: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          election_year: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          election_full: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          api_key: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('DEMO_KEY'))),
          is_active_candidate: Schema.optionalKey(Schema.Boolean),
          sort_null_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          per_page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          max_election_cycle: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCandidatesTotalsByOfficeByParty: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          office: Schema.optionalKey(Schema.Literals(['', 'H', 'S', 'P'])),
          sort_nulls_last: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          sort_hide_null: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          election_year: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          election_full: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          api_key: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('DEMO_KEY'))),
          is_active_candidate: Schema.optionalKey(Schema.Boolean),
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
