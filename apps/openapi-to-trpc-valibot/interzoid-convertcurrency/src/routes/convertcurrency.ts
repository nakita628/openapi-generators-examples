import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const convertcurrencyRouter = t.router({
  getConvertcurrency: t.procedure
    .input(v.object({ license: v.string(), from: v.string(), to: v.string(), amount: v.string() }))
    .output(
      v.partial(
        v.object({
          Code: v.string(),
          Converted: v.string(),
          Credits: v.string(),
          Currency: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
