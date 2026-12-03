import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const electionsRouter = t.router({
  getElections: t.procedure
    .input(
      v.object({
        office: v.picklist(['house', 'senate', 'president']),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        district: v.optional(v.string()),
        state: v.optional(v.string()),
        cycle: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        sort_hide_null: v.optional(v.boolean(), false),
        election_full: v.optional(v.boolean(), true),
        sort_nulls_last: v.optional(v.boolean(), false),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        sort_null_only: v.optional(v.boolean(), false),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
        sort: v.optional(v.string(), '-total_receipts'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getElectionsSearch: t.procedure
    .input(
      v.object({
        office: v.optional(v.array(v.picklist(['house', 'senate', 'president']))),
        cycle: v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        district: v.optional(v.array(v.string())),
        zip: v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        state: v.optional(v.array(v.string())),
        sort_hide_null: v.optional(v.boolean(), false),
        sort_nulls_last: v.optional(v.boolean(), false),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        sort_null_only: v.optional(v.boolean(), false),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
        sort: v.optional(v.array(v.string()), ['sort_order', 'district']),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getElectionsSummary: t.procedure
    .input(
      v.object({
        office: v.picklist(['house', 'senate', 'president']),
        cycle: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        district: v.optional(v.string()),
        state: v.optional(v.string()),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        election_full: v.optional(v.boolean(), true),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
