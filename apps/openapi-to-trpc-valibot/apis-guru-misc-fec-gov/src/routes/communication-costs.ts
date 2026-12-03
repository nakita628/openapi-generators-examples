import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const communicationCostsRouter = t.router({
  getCommunicationCosts: t.procedure
    .input(
      v.object({
        max_amount: v.optional(v.string()),
        max_image_number: v.optional(v.string()),
        sort_nulls_last: v.optional(v.boolean(), false),
        support_oppose_indicator: v.optional(v.array(v.picklist(['S', 'O']))),
        sort_hide_null: v.optional(v.boolean(), false),
        line_number: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
        candidate_id: v.optional(v.array(v.string())),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        min_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        committee_id: v.optional(v.array(v.string())),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        min_amount: v.optional(v.string()),
        min_image_number: v.optional(v.string()),
        sort_null_only: v.optional(v.boolean(), false),
        image_number: v.optional(v.array(v.string())),
        sort: v.optional(v.string()),
        max_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationCostsAggregates: t.procedure
    .input(
      v.object({
        candidate_id: v.optional(v.array(v.string())),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        cycle: v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        support_oppose_indicator: v.optional(v.picklist(['S', 'O'])),
        sort_hide_null: v.optional(v.boolean(), false),
        sort_nulls_last: v.optional(v.boolean(), false),
        committee_id: v.optional(v.array(v.string())),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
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
  getCommunicationCostsByCandidate: t.procedure
    .input(
      v.object({
        office: v.optional(v.picklist(['house', 'senate', 'president'])),
        candidate_id: v.optional(v.array(v.string())),
        cycle: v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        district: v.optional(v.string()),
        state: v.optional(v.string()),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        support_oppose: v.optional(v.picklist(['S', 'O'])),
        election_full: v.optional(v.boolean(), true),
        sort_hide_null: v.optional(v.boolean(), false),
        sort_nulls_last: v.optional(v.boolean(), false),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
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
  getCommunicationCostsTotalsByCandidate: t.procedure
    .input(
      v.object({
        candidate_id: v.optional(v.array(v.string())),
        sort_nulls_last: v.optional(v.boolean(), false),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        cycle: v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        sort_hide_null: v.optional(v.boolean(), false),
        election_full: v.optional(v.boolean(), true),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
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
