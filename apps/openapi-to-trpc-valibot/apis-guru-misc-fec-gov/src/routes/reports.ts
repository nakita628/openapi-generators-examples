import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const reportsRouter = t.router({
  getReportsEntityType: t.procedure
    .input(
      v.object({
        min_debts_owed_amount: v.optional(v.string()),
        max_debts_owed_expenditures: v.optional(v.string()),
        sort_hide_null: v.optional(v.boolean(), false),
        year: v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        max_cash_on_hand_end_period_amount: v.optional(v.string()),
        filer_type: v.optional(v.picklist(['e-file', 'paper'])),
        max_party_coordinated_expenditures: v.optional(v.string()),
        q_spender: v.optional(v.array(v.string())),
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
        max_independent_expenditures: v.optional(v.string()),
        min_party_coordinated_expenditures: v.optional(v.string()),
        committee_type: v.optional(v.array(v.string())),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        min_total_contributions: v.optional(v.string()),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        min_cash_on_hand_end_period_amount: v.optional(v.string()),
        min_receipt_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        sort_null_only: v.optional(v.boolean(), false),
        min_independent_expenditures: v.optional(v.string()),
        q_filer: v.optional(v.array(v.string())),
        max_disbursements_amount: v.optional(v.string()),
        max_total_contributions: v.optional(v.string()),
        cycle: v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        amendment_indicator: v.optional(v.array(v.picklist(['', 'N', 'A', 'T', 'C', 'M', 'S']))),
        sort_nulls_last: v.optional(v.boolean(), false),
        max_receipts_amount: v.optional(v.string()),
        is_amended: v.optional(v.boolean()),
        min_disbursements_amount: v.optional(v.string()),
        min_receipts_amount: v.optional(v.string()),
        candidate_id: v.optional(v.string()),
        beginning_image_number: v.optional(v.array(v.string())),
        sort: v.optional(v.array(v.string()), ['-coverage_end_date']),
        committee_id: v.optional(v.array(v.string())),
        report_type: v.optional(v.array(v.string())),
        most_recent: v.optional(v.boolean()),
        entity_type: v.picklist(['presidential', 'pac-party', 'house-senate', 'ie-only']),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
