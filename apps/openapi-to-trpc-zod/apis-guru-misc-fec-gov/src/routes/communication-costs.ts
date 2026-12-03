import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const communicationCostsRouter = t.router({
  getCommunicationCosts: t.procedure
    .input(
      z.object({
        max_amount: z.string().exactOptional(),
        max_image_number: z.string().exactOptional(),
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        support_oppose_indicator: z.array(z.enum(['S', 'O'])).exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        line_number: z.string().exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        candidate_id: z.array(z.string()).exactOptional(),
        page: z.int32().default(1).exactOptional(),
        min_date: z.iso.date().exactOptional(),
        committee_id: z.array(z.string()).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        min_amount: z.string().exactOptional(),
        min_image_number: z.string().exactOptional(),
        sort_null_only: z.boolean().default(false).exactOptional(),
        image_number: z.array(z.string()).exactOptional(),
        sort: z.string().exactOptional(),
        max_date: z.iso.date().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationCostsAggregates: t.procedure
    .input(
      z.object({
        candidate_id: z.array(z.string()).exactOptional(),
        page: z.int32().default(1).exactOptional(),
        cycle: z.array(z.int32()).exactOptional(),
        support_oppose_indicator: z.enum(['S', 'O']).exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        committee_id: z.array(z.string()).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        sort_null_only: z.boolean().default(false).exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationCostsByCandidate: t.procedure
    .input(
      z.object({
        office: z.enum(['house', 'senate', 'president']).exactOptional(),
        candidate_id: z.array(z.string()).exactOptional(),
        cycle: z.array(z.int32()).exactOptional(),
        district: z.string().exactOptional(),
        state: z.string().exactOptional(),
        page: z.int32().default(1).exactOptional(),
        support_oppose: z.enum(['S', 'O']).exactOptional(),
        election_full: z.boolean().default(true).exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        sort_null_only: z.boolean().default(false).exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationCostsTotalsByCandidate: t.procedure
    .input(
      z.object({
        candidate_id: z.array(z.string()).exactOptional(),
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        page: z.int32().default(1).exactOptional(),
        cycle: z.array(z.int32()).exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        election_full: z.boolean().default(true).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        sort_null_only: z.boolean().default(false).exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
