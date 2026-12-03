import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { UtilityLabelsSchema } from '../components'

const t = initTRPC.create()

export const grammaticalFeaturesRouter = t.router({
  getGrammaticalFeaturesSourceLanguage: t.procedure
    .input(
      z.object({
        source_language: z.enum([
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
    )
    .output(UtilityLabelsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
