import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const totalsRouter = t.router({
  getTotalsByEntity: t.procedure
    .input(
      z.object({
        cycle: z.int32(),
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        sort_null_only: z.boolean().default(false).exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        sort: z.string().default('end_date').exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        page: z.int32().default(1).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTotalsEntityType: t.procedure
    .input(
      z.object({
        max_first_f1_date: z.iso.date().exactOptional(),
        min_receipts: z.string().exactOptional(),
        cycle: z.array(z.int32()).exactOptional(),
        filing_frequency: z
          .array(z.enum(['', 'A', 'M', 'N', 'Q', 'T', 'W', '-A', '-T']))
          .exactOptional(),
        max_receipts: z.string().exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        min_last_debts_owed_by_committee: z.string().exactOptional(),
        max_last_cash_on_hand_end_period: z.string().exactOptional(),
        treasurer_name: z.array(z.string()).exactOptional(),
        sponsor_candidate_id: z.array(z.string()).exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        max_disbursements: z.string().exactOptional(),
        committee_state: z.array(z.string()).exactOptional(),
        committee_type: z.array(z.string()).exactOptional(),
        page: z.int32().default(1).exactOptional(),
        max_last_debts_owed_by_committee: z.string().exactOptional(),
        committee_id: z.array(z.string()).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        committee_designation: z.array(z.string()).exactOptional(),
        sort_null_only: z.boolean().default(false).exactOptional(),
        min_first_f1_date: z.iso.date().exactOptional(),
        organization_type: z.array(z.enum(['', 'C', 'L', 'M', 'T', 'V', 'W'])).exactOptional(),
        sort: z.string().default('-cycle').exactOptional(),
        min_disbursements: z.string().exactOptional(),
        min_last_cash_on_hand_end_period: z.string().exactOptional(),
        entity_type: z.enum([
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
