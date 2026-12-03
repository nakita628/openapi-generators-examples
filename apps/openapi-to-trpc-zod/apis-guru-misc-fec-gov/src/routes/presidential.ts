import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const presidentialRouter = t.router({
  getPresidentialContributionsByCandidate: t.procedure
    .input(
      z.object({
        contributor_state: z.array(z.string()).exactOptional(),
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        page: z.int32().default(1).exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        election_year: z.array(z.int32()).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        sort_null_only: z.boolean().default(false).exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        sort: z.string().default('-net_receipts').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPresidentialContributionsBySize: t.procedure
    .input(
      z.object({
        candidate_id: z.array(z.string()).exactOptional(),
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        page: z.int32().default(1).exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        election_year: z.array(z.int32()).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        size: z
          .array(
            z.union([
              z.literal(0),
              z.literal(200),
              z.literal(500),
              z.literal(1000),
              z.literal(2000),
            ]),
          )
          .exactOptional(),
        sort_null_only: z.boolean().default(false).exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        sort: z.string().default('size').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPresidentialContributionsByState: t.procedure
    .input(
      z.object({
        candidate_id: z.array(z.string()).exactOptional(),
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        page: z.int32().default(1).exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        election_year: z.array(z.int32()).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        sort_null_only: z.boolean().default(false).exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        sort: z.string().default('-contribution_receipt_amount').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPresidentialCoverageEndDate: t.procedure
    .input(
      z.object({
        candidate_id: z.array(z.string()).exactOptional(),
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        page: z.int32().default(1).exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        election_year: z.array(z.int32()).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        sort_null_only: z.boolean().default(false).exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        sort: z.string().default('candidate_id').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPresidentialFinancialSummary: t.procedure
    .input(
      z.object({
        candidate_id: z.array(z.string()).exactOptional(),
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        page: z.int32().default(1).exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        election_year: z.array(z.int32()).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        sort_null_only: z.boolean().default(false).exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        sort: z.string().default('-net_receipts').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
