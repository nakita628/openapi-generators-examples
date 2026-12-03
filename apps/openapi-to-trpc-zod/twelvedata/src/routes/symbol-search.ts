import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetSymbolSearch200ResponseSchema } from '../components'

const t = initTRPC.create()

export const symbolSearchRouter = t.router({
  getSymbolSearch: t.procedure
    .input(
      z.object({
        symbol: z.string(),
        outputsize: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().max(120n))
          .default(30n)
          .exactOptional(),
        show_plan: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(GetSymbolSearch200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
