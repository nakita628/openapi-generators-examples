import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GlobalGetScriptLanguagesLanguageContextSchema } from '../components'

const t = initTRPC.create()

export const scriptLanguageRouter = t.router({
  getScriptLanguage: t.procedure
    .output(
      z.object({
        language_contexts: z.array(GlobalGetScriptLanguagesLanguageContextSchema),
        types_allowed: z.array(z.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
