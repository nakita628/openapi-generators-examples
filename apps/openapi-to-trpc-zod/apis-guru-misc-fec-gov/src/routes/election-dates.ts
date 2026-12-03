import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const electionDatesRouter = t.router({
  getElectionDates: t.procedure
    .input(
      z.object({
        max_update_date: z.iso.date().exactOptional(),
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        max_primary_general_date: z.iso.date().exactOptional(),
        min_update_date: z.iso.date().exactOptional(),
        max_create_date: z.iso.date().exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        min_election_date: z.iso.date().exactOptional(),
        election_party: z.array(z.string()).exactOptional(),
        election_type_id: z.array(z.string()).exactOptional(),
        page: z.int32().default(1).exactOptional(),
        min_create_date: z.iso.date().exactOptional(),
        min_primary_general_date: z.iso.date().exactOptional(),
        election_year: z.array(z.string()).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        election_district: z.array(z.string()).exactOptional(),
        office_sought: z.array(z.enum(['H', 'S', 'P'])).exactOptional(),
        sort_null_only: z.boolean().default(false).exactOptional(),
        max_election_date: z.iso.date().exactOptional(),
        sort: z.string().default('-election_date').exactOptional(),
        election_state: z.array(z.string()).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
