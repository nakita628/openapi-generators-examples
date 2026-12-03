import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const numbersRouter = t.router({
  getNumbers: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postNumbersBuyDedicatedNumber: t.procedure
    .input(z.object({ dedicated_number: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumbersSearchCountrySearch1SearchType2: t.procedure
    .input(z.object({ country: z.string(), search: z.string(), search_type: z.number() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
