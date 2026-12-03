import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GlobalGetScriptLanguagesLanguageContextSchema } from '../components'

const t = initTRPC.create()

export const scriptLanguageRouter = t.router({
  getScriptLanguage: t.procedure
    .output(
      v.object({
        language_contexts: v.array(GlobalGetScriptLanguagesLanguageContextSchema),
        types_allowed: v.array(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
