import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CurrencySchema } from '../components'

const t = initTRPC.create()

export const productCurrencyListJsonRouter = t.router({
  getProductCurrencyListJson: t.procedure
    .input(
      z.object({
        start: z.int().default(0).exactOptional(),
        count: z.int().default(10).exactOptional(),
        params: z.string().default('name,iso3,default,avail').exactOptional(),
        page_cursor: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
        response_fields: z.string().exactOptional(),
        default: z.boolean().exactOptional(),
        avail: z.boolean().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ currency: z.array(CurrencySchema).exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
