import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { HLRLookupResponseSchema } from '../components'

const t = initTRPC.create()

export const hlrLookupRouter = t.router({
  getHlrLookup: t.procedure
    .input(v.object({ number: v.string(), 'country-code': v.optional(v.string()) }))
    .output(HLRLookupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
