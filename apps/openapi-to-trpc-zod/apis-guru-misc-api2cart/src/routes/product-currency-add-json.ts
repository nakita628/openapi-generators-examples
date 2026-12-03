import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const productCurrencyAddJsonRouter = t.router({
  postProductCurrencyAddJson: t.procedure
    .input(
      z.object({
        iso3: z.string(),
        rate: z.number(),
        name: z.string().exactOptional(),
        avail: z.boolean().default(true).exactOptional(),
        symbol_left: z.string().exactOptional(),
        symbol_right: z.string().exactOptional(),
        default: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ currency_id: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
