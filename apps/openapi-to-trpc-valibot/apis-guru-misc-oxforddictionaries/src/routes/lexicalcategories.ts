import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { UtilityLabelsSchema } from '../components'

const t = initTRPC.create()

export const lexicalcategoriesRouter = t.router({
  getLexicalcategoriesLanguage: t.procedure
    .input(
      v.object({
        language: v.picklist([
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
    )
    .output(UtilityLabelsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
