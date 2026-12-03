import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const auditPrimaryCategoryRouter = t.router({
  getAuditPrimaryCategory: t.procedure
    .input(
      z.object({
        sort_nulls_last: z.boolean().default(false).exactOptional(),
        page: z.int32().default(1).exactOptional(),
        primary_category_name: z.array(z.string()).exactOptional(),
        sort_hide_null: z.boolean().default(false).exactOptional(),
        api_key: z.string().default('DEMO_KEY'),
        primary_category_id: z.array(z.string()).exactOptional(),
        sort_null_only: z.boolean().default(false).exactOptional(),
        per_page: z.int32().default(20).exactOptional(),
        sort: z.string().default('primary_category_name').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
