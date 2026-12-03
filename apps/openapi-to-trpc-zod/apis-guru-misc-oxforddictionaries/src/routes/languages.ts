import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { LanguagesSchema } from '../components'

const t = initTRPC.create()

export const languagesRouter = t.router({
  getLanguages: t.procedure
    .input(
      z.object({
        sourceLanguage: z
          .enum([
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
          ])
          .exactOptional(),
        targetLanguage: z
          .enum(['es', 'en', 'lv', 'nso', 'zu', 'ms', 'id', 'tn', 'ur', 'hi', 'sw', 'ro'])
          .exactOptional(),
      }),
    )
    .output(LanguagesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
