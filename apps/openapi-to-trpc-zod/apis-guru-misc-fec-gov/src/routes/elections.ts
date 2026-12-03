import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const electionsRouter = t.router({
  getElections: t.procedure
    .input(
      z.object({
        office: z.enum(['house', 'senate', 'president']),
        page: z.int32().default(1).exactOptional(),
        district: z.string().exactOptional(),
        state: z.string().exactOptional(),
        cycle: z.int32(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        election_full: z.boolean().default(true).exactOptional(),
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        sort_null_only: z.boolean().default(false).exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        sort: z.string().default('-total_receipts').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getElectionsSearch: t.procedure
    .input(
      z.object({
        office: z.array(z.enum(['house', 'senate', 'president'])).exactOptional(),
        cycle: z.array(z.int32()).exactOptional(),
        district: z.array(z.string()).exactOptional(),
        zip: z.array(z.int32()).exactOptional(),
        state: z.array(z.string()).exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        page: z.int32().default(1).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        sort_null_only: z.boolean().default(false).exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        sort: z.array(z.string()).default(['sort_order', 'district']).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getElectionsSummary: t.procedure
    .input(
      z.object({
        office: z.enum(['house', 'senate', 'president']),
        cycle: z.int32(),
        district: z.string().exactOptional(),
        state: z.string().exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        election_full: z.boolean().default(true).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
