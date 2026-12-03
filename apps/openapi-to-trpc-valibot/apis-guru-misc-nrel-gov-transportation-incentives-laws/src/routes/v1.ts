import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1CategoryListOutputFormat: t.procedure
    .input(
      v.object({
        output_format: v.optional(v.picklist(['json', 'xml']), 'json'),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        type: v.optional(v.picklist(['tech', 'user', 'regulation', 'incentive'])),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PocsOutputFormat: t.procedure
    .input(
      v.object({
        output_format: v.optional(v.picklist(['json', 'xml']), 'json'),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        jurisdiction: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IdOutputFormat: t.procedure
    .input(
      v.object({
        output_format: v.optional(v.picklist(['json', 'xml']), 'json'),
        api_key: v.optional(v.string(), 'DEMO_KEY'),
        id: v.pipe(v.number(), v.integer()),
        poc: v.optional(v.boolean(), false),
        expired: v.optional(v.boolean(), false),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
