import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GlobalGetScriptLanguagesLanguageContextSchema } from '../components'

const t = initTRPC.create()

export const scriptLanguageRouter = t.router({
  getScriptLanguage: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          language_contexts: Schema.Array(GlobalGetScriptLanguagesLanguageContextSchema),
          types_allowed: Schema.Array(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
