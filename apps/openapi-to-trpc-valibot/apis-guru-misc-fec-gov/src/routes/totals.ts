import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const totalsRouter = t.router({
  getTotalsByEntity: t.procedure
    .input(
      v.object({
        cycle: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        sort_nulls_last: v.optional(v.boolean(), false),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
        sort_null_only: v.optional(v.boolean(), false),
        sort_hide_null: v.optional(v.boolean(), false),
        sort: v.optional(v.string(), 'end_date'),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTotalsEntityType: t.procedure
    .input(
      v.object({
        max_first_f1_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        min_receipts: v.optional(v.string()),
        cycle: v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        filing_frequency: v.optional(
          v.array(v.picklist(['', 'A', 'M', 'N', 'Q', 'T', 'W', '-A', '-T'])),
        ),
        max_receipts: v.optional(v.string()),
        sort_hide_null: v.optional(v.boolean(), false),
        sort_nulls_last: v.optional(v.boolean(), false),
        min_last_debts_owed_by_committee: v.optional(v.string()),
        max_last_cash_on_hand_end_period: v.optional(v.string()),
        treasurer_name: v.optional(v.array(v.string())),
        sponsor_candidate_id: v.optional(v.array(v.string())),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
        max_disbursements: v.optional(v.string()),
        committee_state: v.optional(v.array(v.string())),
        committee_type: v.optional(v.array(v.string())),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        max_last_debts_owed_by_committee: v.optional(v.string()),
        committee_id: v.optional(v.array(v.string())),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        committee_designation: v.optional(v.array(v.string())),
        sort_null_only: v.optional(v.boolean(), false),
        min_first_f1_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        organization_type: v.optional(v.array(v.picklist(['', 'C', 'L', 'M', 'T', 'V', 'W']))),
        sort: v.optional(v.string(), '-cycle'),
        min_disbursements: v.optional(v.string()),
        min_last_cash_on_hand_end_period: v.optional(v.string()),
        entity_type: v.picklist([
          'presidential',
          'pac',
          'party',
          'pac-party',
          'house-senate',
          'ie-only',
        ]),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
