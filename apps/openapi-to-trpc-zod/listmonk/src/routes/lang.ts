import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { LanguagePackSchema } from '../components'

const t = initTRPC.create()

export const langRouter = t.router({
  getLangLang: t.procedure
    .input(z.object({ lang: z.string() }))
    .output(z.object({ data: LanguagePackSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
