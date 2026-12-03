import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const committeeRouter = t.router({
  getCommitteeCommitteeId: t.procedure
    .input(
      v.object({
        designation: v.optional(v.array(v.picklist(['', 'A', 'J', 'P', 'U', 'B', 'D']))),
        committee_type: v.optional(
          v.array(
            v.picklist([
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
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        filing_frequency: v.optional(
          v.array(v.picklist(['', 'A', 'M', 'N', 'Q', 'T', 'W', '-A', '-T'])),
        ),
        cycle: v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        sort_hide_null: v.optional(v.boolean(), false),
        year: v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        sort_nulls_last: v.optional(v.boolean(), false),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        sort_null_only: v.optional(v.boolean(), false),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
        organization_type: v.optional(v.array(v.picklist(['', 'C', 'L', 'M', 'T', 'V', 'W']))),
        sort: v.optional(v.string(), 'name'),
        committee_id: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeCommitteeIdCandidates: t.procedure
    .input(
      v.object({
        office: v.optional(v.array(v.picklist(['', 'H', 'S', 'P']))),
        candidate_status: v.optional(v.array(v.picklist(['', 'C', 'F', 'N', 'P']))),
        cycle: v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        sort_nulls_last: v.optional(v.boolean(), false),
        state: v.optional(v.array(v.string())),
        district: v.optional(v.array(v.string())),
        year: v.optional(v.string()),
        name: v.optional(v.array(v.string())),
        sort_hide_null: v.optional(v.boolean(), false),
        federal_funds_flag: v.optional(v.boolean()),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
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
        sort_null_only: v.optional(v.boolean(), false),
        incumbent_challenge: v.optional(v.array(v.picklist(['', 'I', 'C', 'O']))),
        party: v.optional(v.array(v.string())),
        committee_id: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeCommitteeIdCandidatesHistory: t.procedure
    .input(
      v.object({
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        sort_nulls_last: v.optional(v.boolean(), false),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
        sort_null_only: v.optional(v.boolean(), false),
        sort_hide_null: v.optional(v.boolean(), false),
        sort: v.optional(v.string(), '-two_year_period'),
        election_full: v.optional(v.boolean(), true),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        committee_id: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeCommitteeIdCandidatesHistoryCycle: t.procedure
    .input(
      v.object({
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        sort_nulls_last: v.optional(v.boolean(), false),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
        sort_null_only: v.optional(v.boolean(), false),
        sort_hide_null: v.optional(v.boolean(), false),
        sort: v.optional(v.string(), '-two_year_period'),
        election_full: v.optional(v.boolean(), true),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        committee_id: v.string(),
        cycle: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeCommitteeIdFilings: t.procedure
    .input(
      v.object({
        office: v.optional(v.array(v.picklist(['', 'H', 'S', 'P']))),
        file_number: v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        form_category: v.optional(v.array(v.string())),
        cycle: v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        district: v.optional(v.array(v.string())),
        document_type: v.optional(v.array(v.string())),
        sort_hide_null: v.optional(v.boolean(), false),
        state: v.optional(v.array(v.string())),
        amendment_indicator: v.optional(v.array(v.picklist(['', 'N', 'A', 'T', 'C', 'M', 'S']))),
        sort_nulls_last: v.optional(v.boolean(), false),
        is_amended: v.optional(v.boolean()),
        filer_type: v.optional(v.picklist(['e-file', 'paper'])),
        max_receipt_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
        primary_general_indicator: v.optional(v.array(v.string())),
        request_type: v.optional(v.array(v.string())),
        report_year: v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        form_type: v.optional(v.array(v.string())),
        committee_type: v.optional(v.string()),
        beginning_image_number: v.optional(v.array(v.string())),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        sort: v.optional(v.array(v.string()), ['-receipt_date']),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        min_receipt_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        sort_null_only: v.optional(v.boolean(), false),
        q_filer: v.optional(v.array(v.string())),
        report_type: v.optional(v.array(v.string())),
        party: v.optional(v.array(v.string())),
        most_recent: v.optional(v.boolean()),
        committee_id: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeCommitteeIdHistory: t.procedure
    .input(
      v.object({
        designation: v.optional(v.array(v.picklist(['', 'A', 'J', 'P', 'U', 'B', 'D']))),
        sort_nulls_last: v.optional(v.boolean(), false),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        sort_hide_null: v.optional(v.boolean(), false),
        election_full: v.optional(v.boolean(), true),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        sort_null_only: v.optional(v.boolean(), false),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
        sort: v.optional(v.string(), '-cycle'),
        committee_id: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeCommitteeIdHistoryCycle: t.procedure
    .input(
      v.object({
        designation: v.optional(v.array(v.picklist(['', 'A', 'J', 'P', 'U', 'B', 'D']))),
        sort_nulls_last: v.optional(v.boolean(), false),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        sort_hide_null: v.optional(v.boolean(), false),
        election_full: v.optional(v.boolean(), true),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        sort_null_only: v.optional(v.boolean(), false),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
        sort: v.optional(v.string(), '-cycle'),
        committee_id: v.string(),
        cycle: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeCommitteeIdReports: t.procedure
    .input(
      v.object({
        min_debts_owed_amount: v.optional(v.string()),
        max_disbursements_amount: v.optional(v.string()),
        max_total_contributions: v.optional(v.string()),
        max_debts_owed_expenditures: v.optional(v.string()),
        cycle: v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        sort_nulls_last: v.optional(v.boolean(), false),
        sort_hide_null: v.optional(v.boolean(), false),
        year: v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        max_receipts_amount: v.optional(v.string()),
        max_cash_on_hand_end_period_amount: v.optional(v.string()),
        is_amended: v.optional(v.boolean()),
        min_disbursements_amount: v.optional(v.string()),
        max_party_coordinated_expenditures: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
        max_independent_expenditures: v.optional(v.string()),
        min_receipts_amount: v.optional(v.string()),
        min_party_coordinated_expenditures: v.optional(v.string()),
        candidate_id: v.optional(v.string()),
        beginning_image_number: v.optional(v.array(v.string())),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        type: v.optional(v.array(v.string())),
        sort: v.optional(v.array(v.string()), ['-coverage_end_date']),
        min_total_contributions: v.optional(v.string()),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        min_cash_on_hand_end_period_amount: v.optional(v.string()),
        sort_null_only: v.optional(v.boolean(), false),
        min_independent_expenditures: v.optional(v.string()),
        report_type: v.optional(v.array(v.string())),
        committee_id: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeCommitteeIdTotals: t.procedure
    .input(
      v.object({
        cycle: v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        sort_nulls_last: v.optional(v.boolean(), false),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
        sort_null_only: v.optional(v.boolean(), false),
        sort_hide_null: v.optional(v.boolean(), false),
        sort: v.optional(v.string(), '-cycle'),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        committee_id: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
