import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      sourceLanguage: v.optional(
        v.picklist([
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
      targetLanguage: v.optional(
        v.picklist(['es', 'en', 'lv', 'nso', 'zu', 'ms', 'id', 'tn', 'ur', 'hi', 'sw', 'ro']),
      ),
    }),
  )
  .output(LanguagesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
