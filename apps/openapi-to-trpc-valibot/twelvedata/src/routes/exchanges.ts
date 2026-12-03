import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FormatEnumSchema, GetExchanges200ResponseSchema, TypeEnumSchema } from '../components'

const t = initTRPC.create()

export const exchangesRouter = t.router({
  getExchanges: t.procedure
    .input(
      v.object({
        type: v.optional(TypeEnumSchema),
        name: v.optional(v.string()),
        code: v.optional(v.string()),
        country: v.optional(v.string()),
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.string(), ';'),
        show_plan: v.optional(v.boolean(), false),
      }),
    )
    .output(GetExchanges200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
