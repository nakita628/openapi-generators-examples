import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const auditCaseRouter = t.router({
  getAuditCase: t.procedure
    .input(
      z.object({
        audit_case_id: z.array(z.string()).exactOptional(),
        cycle: z.array(z.int32()).exactOptional(),
        sub_category_id: z.string().default('all').exactOptional(),
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        min_election_cycle: z.int32().exactOptional(),
        audit_id: z.array(z.int32()).exactOptional(),
        q: z.array(z.string()).exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        max_election_cycle: z.int32().exactOptional(),
        candidate_id: z.array(z.string()).exactOptional(),
        committee_type: z.array(z.string()).exactOptional(),
        qq: z.array(z.string()).exactOptional(),
        page: z.int32().default(1).exactOptional(),
        committee_id: z.array(z.string()).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        committee_designation: z.string().exactOptional(),
        primary_category_id: z.string().default('all').exactOptional(),
        sort_null_only: z.boolean().default(false).exactOptional(),
        sort: z.array(z.string()).default(['-cycle', 'committee_name']).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
