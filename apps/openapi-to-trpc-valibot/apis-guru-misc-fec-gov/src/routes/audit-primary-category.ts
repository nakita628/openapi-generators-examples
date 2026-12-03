import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const auditPrimaryCategoryRouter = t.router({
  getAuditPrimaryCategory: t.procedure
    .input(
      v.object({
        sort_nulls_last: v.optional(v.boolean(), false),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        primary_category_name: v.optional(v.array(v.string())),
        sort_hide_null: v.optional(v.boolean(), false),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        primary_category_id: v.optional(v.array(v.string())),
        sort_null_only: v.optional(v.boolean(), false),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
        sort: v.optional(v.string(), 'primary_category_name'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
