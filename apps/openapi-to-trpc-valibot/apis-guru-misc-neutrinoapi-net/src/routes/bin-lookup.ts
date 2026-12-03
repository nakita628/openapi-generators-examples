import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BINLookupResponseSchema } from '../components'

const t = initTRPC.create()

export const binLookupRouter = t.router({
  getBinLookup: t.procedure
    .input(v.object({ 'bin-number': v.string(), 'customer-ip': v.optional(v.string()) }))
    .output(BINLookupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
