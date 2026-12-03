import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SystemObjectSchema } from '../components'

const t = initTRPC.create()

export const CabwiseRouter = t.router({
  getCabwiseSearch: t.procedure
    .input(
      v.object({
        lat: v.number(),
        lon: v.number(),
        optype: v.optional(v.string()),
        wc: v.optional(v.string()),
        radius: v.optional(v.number()),
        name: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        legacyFormat: v.optional(v.boolean()),
        forceXml: v.optional(v.boolean()),
        twentyFourSevenOnly: v.optional(v.boolean()),
      }),
    )
    .output(SystemObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
