import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const stateElectionOfficeRouter = t.router({
  getStateElectionOffice: t.procedure
    .input(
      z.object({
        sort_null_only: z.boolean().default(false).exactOptional(),
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        state: z.string(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        sort: z.string().exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        page: z.int32().default(1).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
