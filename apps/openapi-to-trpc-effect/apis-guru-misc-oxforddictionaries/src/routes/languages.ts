import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { LanguagesSchema } from '../components'

const t = initTRPC.create()

export const languagesRouter = t.router({
  getLanguages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sourceLanguage: Schema.optionalKey(
            Schema.Literals([
              'es',
              'en',
              'lv',
              'nso',
              'zu',
              'ms',
              'id',
              'tn',
              'ur',
              'hi',
              'sw',
              'ro',
              'de',
              'pt',
              'ta',
              'gu',
            ]),
          ),
          targetLanguage: Schema.optionalKey(
            Schema.Literals([
              'es',
              'en',
              'lv',
              'nso',
              'zu',
              'ms',
              'id',
              'tn',
              'ur',
              'hi',
              'sw',
              'ro',
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LanguagesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
