import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const cityRouter = t.router({
  getCity: t.procedure
    .input(
      v.object({
        key: v.string(),
        lng: v.number(),
        lat: v.number(),
        format: v.optional(v.picklist(['json', 'xml'])),
      }),
    )
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
