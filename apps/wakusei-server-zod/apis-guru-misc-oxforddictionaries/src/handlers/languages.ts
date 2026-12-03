import { os } from '@orpc/server'
import * as z from 'zod'
import { LanguagesSchema } from '../components'

export const getLanguages = os
  .route({
    method: 'GET',
    path: '/languages',
    tags: ['Utility'],
    summary: 'Lists available dictionaries',
    description:
      'Returns a list of monolingual and bilingual language datasets available in the API\n',
    successDescription: 'Successful response.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
