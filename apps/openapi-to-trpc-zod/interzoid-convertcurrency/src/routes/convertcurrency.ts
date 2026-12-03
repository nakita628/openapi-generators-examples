import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const convertcurrencyRouter = t.router({
  getConvertcurrency: t.procedure
    .input(z.object({ license: z.string(), from: z.string(), to: z.string(), amount: z.string() }))
    .output(
      z.object({
        Code: z.string().exactOptional(),
        Converted: z.string().exactOptional(),
        Credits: z.string().exactOptional(),
        Currency: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
