import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { LanguagePackSchema } from '../components'

const t = initTRPC.create()

export const langRouter = t.router({
  getLangLang: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(LanguagePackSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
