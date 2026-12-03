import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const auditCaseRouter = t.router({
  getAuditCase: t.procedure
    .input(
      v.object({
        audit_case_id: v.optional(v.array(v.string())),
        cycle: v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        sub_category_id: v.optional(v.string(), 'all'),
        sort_nulls_last: v.optional(v.boolean(), false),
        sort_hide_null: v.optional(v.boolean(), false),
        min_election_cycle: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        audit_id: v.optional(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        ),
        q: v.optional(v.array(v.string())),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
        max_election_cycle: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        candidate_id: v.optional(v.array(v.string())),
        committee_type: v.optional(v.array(v.string())),
        qq: v.optional(v.array(v.string())),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        committee_id: v.optional(v.array(v.string())),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        committee_designation: v.optional(v.string()),
        primary_category_id: v.optional(v.string(), 'all'),
        sort_null_only: v.optional(v.boolean(), false),
        sort: v.optional(v.array(v.string()), ['-cycle', 'committee_name']),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
