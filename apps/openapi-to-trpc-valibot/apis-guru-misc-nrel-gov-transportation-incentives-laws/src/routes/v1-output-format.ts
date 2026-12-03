import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const v1OutputFormatRouter = t.router({
  getV1OutputFormat: t.procedure
    .input(
      v.object({
        output_format: v.optional(v.picklist(['json', 'xml', 'csv']), 'json'),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        limit: v.optional(v.pipe(v.number(), v.integer()), 10),
        jurisdiction: v.optional(v.string()),
        technology: v.optional(v.string()),
        incentive_type: v.optional(v.string()),
        regulation_type: v.optional(v.string()),
        user_type: v.optional(v.string()),
        poc: v.optional(v.boolean(), false),
        recent: v.optional(v.boolean(), false),
        expired: v.optional(v.boolean(), false),
        law_type: v.optional(v.string()),
        keyword: v.optional(v.string()),
        local: v.optional(v.boolean(), false),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
