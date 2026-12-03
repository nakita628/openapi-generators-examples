import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const latestRouter = t.router({
  getLatestBaseCurrency: t.procedure
    .input(z.object({ base_currency: z.string() }))
    .output(
      z.object({
        base: z
          .string()
          .meta({
            description: 'The currency code you supplied as base in your request',
            examples: ['USD'],
          })
          .exactOptional(),
        date: z
          .string()
          .meta({ description: 'The date these exchange rates are for' })
          .exactOptional(),
        rates: z
          .record(z.string(), z.number())
          .meta({ description: 'Each supported currency code in terms of the base currency' })
          .exactOptional(),
        time_last_updated: z
          .int()
          .meta({
            description: 'The epoch time this set of exchange rates was generated',
            examples: [1556293443],
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
