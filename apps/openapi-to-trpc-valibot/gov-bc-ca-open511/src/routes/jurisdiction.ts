import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const jurisdictionRouter = t.router({
  getJurisdiction: t.procedure
    .input(v.object({ format: v.optional(v.picklist(['json', 'xml']), 'json') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
