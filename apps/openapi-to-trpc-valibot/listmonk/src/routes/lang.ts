import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { LanguagePackSchema } from '../components'

const t = initTRPC.create()

export const langRouter = t.router({
  getLangLang: t.procedure
    .input(v.object({ lang: v.string() }))
    .output(v.partial(v.object({ data: LanguagePackSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
