import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UtilityLabelsSchema } from '../components'

const t = initTRPC.create()

export const lexicalcategoriesRouter = t.router({
  getLexicalcategoriesLanguage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          language: Schema.Literals([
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
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UtilityLabelsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
