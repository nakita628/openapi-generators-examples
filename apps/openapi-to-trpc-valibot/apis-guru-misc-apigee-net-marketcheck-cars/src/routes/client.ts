import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const clientRouter = t.router({
  getClientConfigureGet: t.procedure
    .input(v.object({ api_key: v.optional(v.string()), country: v.picklist(['US', 'CA', 'UK']) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClientConfigureSet: t.procedure
    .input(v.object({ api_key: v.optional(v.string()), country: v.picklist(['US', 'CA', 'UK']) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
