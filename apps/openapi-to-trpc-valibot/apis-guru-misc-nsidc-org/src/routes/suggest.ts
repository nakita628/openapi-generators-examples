import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const suggestRouter = t.router({
  getSuggest: t.procedure
    .input(v.object({ q: v.string(), source: v.optional(v.picklist(['NSIDC', 'ADE']), 'NSIDC') }))
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
