import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const candidatesRouter = t.router({
  getCandidates: t.procedure
    .input(
      v.object({
        office: v.optional(v.array(v.picklist(['', 'H', 'S', 'P']))),
        candidate_status: v.optional(v.array(v.picklist(['', 'C', 'F', 'N', 'P']))),
        cycle: v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        district: v.optional(v.array(v.string())),
        sort_nulls_last: v.optional(v.boolean(), false),
        sort_hide_null: v.optional(v.boolean(), false),
        year: v.optional(v.string()),
        state: v.optional(v.array(v.string())),
        name: v.optional(v.array(v.string())),
        is_active_candidate: v.optional(v.boolean()),
        q: v.optional(v.array(v.string())),
        federal_funds_flag: v.optional(v.boolean()),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
        candidate_id: v.optional(v.array(v.string())),
        min_first_file_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        sort: v.optional(v.string(), 'name'),
        has_raised_funds: v.optional(v.boolean()),
        election_year: v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        incumbent_challenge: v.optional(v.array(v.picklist(['', 'I', 'C', 'O']))),
        sort_null_only: v.optional(v.boolean(), false),
        max_first_file_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        party: v.optional(v.array(v.string())),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCandidatesSearch: t.procedure
    .input(
      v.object({
        office: v.optional(v.array(v.picklist(['', 'H', 'S', 'P']))),
        candidate_status: v.optional(v.array(v.picklist(['', 'C', 'F', 'N', 'P']))),
        cycle: v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        district: v.optional(v.array(v.string())),
        sort_nulls_last: v.optional(v.boolean(), false),
        sort_hide_null: v.optional(v.boolean(), false),
        year: v.optional(v.string()),
        state: v.optional(v.array(v.string())),
        name: v.optional(v.array(v.string())),
        is_active_candidate: v.optional(v.boolean()),
        q: v.optional(v.array(v.string())),
        federal_funds_flag: v.optional(v.boolean()),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
        candidate_id: v.optional(v.array(v.string())),
        min_first_file_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        sort: v.optional(v.string(), 'name'),
        has_raised_funds: v.optional(v.boolean()),
        election_year: v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        incumbent_challenge: v.optional(v.array(v.picklist(['', 'I', 'C', 'O']))),
        sort_null_only: v.optional(v.boolean(), false),
        max_first_file_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        party: v.optional(v.array(v.string())),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCandidatesTotals: t.procedure
    .input(
      v.object({
        office: v.optional(v.array(v.picklist(['', 'H', 'S', 'P']))),
        min_receipts: v.optional(v.string()),
        cycle: v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        district: v.optional(v.array(v.string())),
        max_receipts: v.optional(v.string()),
        sort_hide_null: v.optional(v.boolean(), false),
        state: v.optional(v.array(v.string())),
        max_debts_owed_by_committee: v.optional(v.string()),
        sort_nulls_last: v.optional(v.boolean(), false),
        min_debts_owed_by_committee: v.optional(v.string()),
        is_active_candidate: v.optional(v.boolean()),
        q: v.optional(v.array(v.string())),
        federal_funds_flag: v.optional(v.boolean()),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
        max_cash_on_hand_end_period: v.optional(v.string()),
        max_disbursements: v.optional(v.string()),
        candidate_id: v.optional(v.array(v.string())),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        has_raised_funds: v.optional(v.boolean()),
        election_full: v.optional(v.boolean(), true),
        election_year: v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        sort_null_only: v.optional(v.boolean(), false),
        min_cash_on_hand_end_period: v.optional(v.string()),
        sort: v.optional(v.string()),
        party: v.optional(v.array(v.string())),
        min_disbursements: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCandidatesTotalsAggregates: t.procedure
    .input(
      v.object({
        office: v.optional(v.picklist(['', 'H', 'S', 'P'])),
        sort_nulls_last: v.optional(v.boolean(), false),
        district: v.optional(v.array(v.string())),
        state: v.optional(v.array(v.string())),
        min_election_cycle: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        sort_hide_null: v.optional(v.boolean(), false),
        is_active_candidate: v.optional(v.boolean()),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
        max_election_cycle: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        aggregate_by: v.optional(
          v.picklist(['office', 'office-state', 'office-state-district', 'office-party']),
        ),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        election_year: v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        election_full: v.optional(v.boolean(), true),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        sort_null_only: v.optional(v.boolean(), false),
        sort: v.optional(v.array(v.string()), ['-election_year']),
        party: v.optional(v.picklist(['', 'DEM', 'REP', 'OTHER'])),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCandidatesTotalsByOffice: t.procedure
    .input(
      v.object({
        office: v.optional(v.picklist(['', 'H', 'S', 'P'])),
        sort_nulls_last: v.optional(v.boolean(), false),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        min_election_cycle: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        sort_hide_null: v.optional(v.boolean(), false),
        election_year: v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        election_full: v.optional(v.boolean(), true),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        is_active_candidate: v.optional(v.boolean()),
        sort_null_only: v.optional(v.boolean(), false),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
        max_election_cycle: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        sort: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCandidatesTotalsByOfficeByParty: t.procedure
    .input(
      v.object({
        office: v.optional(v.picklist(['', 'H', 'S', 'P'])),
        sort_nulls_last: v.optional(v.boolean(), false),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        sort_hide_null: v.optional(v.boolean(), false),
        election_year: v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        election_full: v.optional(v.boolean(), true),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        is_active_candidate: v.optional(v.boolean()),
        sort_null_only: v.optional(v.boolean(), false),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
        sort: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
