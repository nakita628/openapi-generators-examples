import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const radAnalystRouter = t.router({
  getRadAnalyst: t.procedure
    .input(
      z.object({
        min_assignment_update_date: z.iso.date().exactOptional(),
        max_assignment_update_date: z.iso.date().exactOptional(),
        analyst_short_id: z.array(z.int32()).exactOptional(),
        email: z.array(z.string()).exactOptional(),
        page: z.int32().default(1).exactOptional(),
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        title: z.array(z.string()).exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        committee_id: z.array(z.string()).exactOptional(),
        name: z.array(z.string()).exactOptional(),
        telephone_ext: z.array(z.int32()).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        analyst_id: z.array(z.int32()).exactOptional(),
        sort_null_only: z.boolean().default(false).exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
