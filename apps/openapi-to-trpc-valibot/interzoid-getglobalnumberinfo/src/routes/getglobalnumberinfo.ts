import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const getglobalnumberinfoRouter = t.router({
  getGetglobalnumberinfo: t.procedure
    .input(v.object({ license: v.string(), intlnumber: v.string() }))
    .output(
      v.partial(
        v.object({
          Code: v.string(),
          Country: v.string(),
          Credits: v.string(),
          Language2: v.string(),
          Language3: v.string(),
          Mobile: v.string(),
          PrimaryCity: v.string(),
          PrimaryLanguage: v.string(),
          Region: v.string(),
          Wealth: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
