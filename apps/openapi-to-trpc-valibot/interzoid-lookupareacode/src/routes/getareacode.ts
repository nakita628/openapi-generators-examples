import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const getareacodeRouter = t.router({
  getGetareacode: t.procedure
    .input(v.object({ license: v.string(), areacode: v.string() }))
    .output(
      v.partial(
        v.object({
          Abbreviation: v.string(),
          AreaCode: v.string(),
          Code: v.string(),
          Credits: v.string(),
          Locale: v.string(),
          PrimaryCity: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
