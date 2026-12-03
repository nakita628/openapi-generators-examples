import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { UtilityLabelsSchema } from '../components'

const t = initTRPC.create()

export const lexicalcategoriesRouter = t.router({
  getLexicalcategoriesLanguage: t.procedure
    .input(
      z.object({
        language: z.enum([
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
