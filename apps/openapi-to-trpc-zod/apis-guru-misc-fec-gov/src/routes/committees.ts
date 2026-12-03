import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const committeesRouter = t.router({
  getCommittees: t.procedure
    .input(
      z.object({
        designation: z.array(z.enum(['', 'A', 'J', 'P', 'U', 'B', 'D'])).exactOptional(),
        max_first_f1_date: z.iso.date().exactOptional(),
        min_first_f1_date: z.iso.date().exactOptional(),
        cycle: z.array(z.int32()).exactOptional(),
        filing_frequency: z
          .array(z.enum(['', 'A', 'M', 'N', 'Q', 'T', 'W', '-A', '-T']))
          .exactOptional(),
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        year: z.array(z.int32()).exactOptional(),
        state: z.array(z.string()).exactOptional(),
        sponsor_candidate_id: z.array(z.string()).exactOptional(),
        q: z.array(z.string()).exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        min_last_f1_date: z.iso.date().exactOptional(),
        candidate_id: z.array(z.string()).exactOptional(),
        committee_type: z
          .array(
            z.enum([
              '',
              'C',
              'D',
              'E',
              'H',
              'I',
              'N',
              'O',
              'P',
              'Q',
              'S',
              'U',
              'V',
              'W',
              'X',
              'Y',
              'Z',
            ]),
          )
          .exactOptional(),
        min_first_file_date: z.iso.date().exactOptional(),
        page: z.int32().default(1).exactOptional(),
        sort: z.string().default('name').exactOptional(),
        committee_id: z.array(z.string()).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        sort_null_only: z.boolean().default(false).exactOptional(),
        max_last_f1_date: z.iso.date().exactOptional(),
        treasurer_name: z.array(z.string()).exactOptional(),
        organization_type: z.array(z.enum(['', 'C', 'L', 'M', 'T', 'V', 'W'])).exactOptional(),
        max_first_file_date: z.iso.date().exactOptional(),
        party: z.array(z.string()).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
