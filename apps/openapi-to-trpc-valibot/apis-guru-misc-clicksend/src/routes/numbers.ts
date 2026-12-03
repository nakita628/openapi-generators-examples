import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const numbersRouter = t.router({
  getNumbers: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postNumbersBuyDedicatedNumber: t.procedure
    .input(v.object({ dedicated_number: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersSearchCountrySearch1SearchType2: t.procedure
    .input(v.object({ country: v.string(), search: v.string(), search_type: v.number() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
