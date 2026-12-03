import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UtilityLabelsSchema } from '../components'

const t = initTRPC.create()

export const grammaticalFeaturesRouter = t.router({
  getGrammaticalFeaturesSourceLanguage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_language: Schema.Literals([
            'en',
            'es',
            'lv',
            'nso',
            'zu',
            'ms',
            'tn',
            'ur',
            'hi',
            'sw',
            'de',
            'pt',
            'ta',
            'gu',
          ]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UtilityLabelsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
