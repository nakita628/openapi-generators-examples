import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FormatEnumSchema, GetApiUsage200ResponseSchema } from '../components'

const t = initTRPC.create()

export const apiUsageRouter = t.router({
  getApiUsage: t.procedure
    .input(
      v.object({
        format: v.optional(FormatEnumSchema),
        delimiter: v.optional(v.string(), ';'),
        timezone: v.optional(v.string(), 'UTC'),
      }),
    )
    .output(GetApiUsage200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
