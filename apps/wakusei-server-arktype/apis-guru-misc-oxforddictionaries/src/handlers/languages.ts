import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'sourceLanguage?': type(
        "'es' | 'en' | 'lv' | 'nso' | 'zu' | 'ms' | 'id' | 'tn' | 'ur' | 'hi' | 'sw' | 'ro' | 'de' | 'pt' | 'ta' | 'gu'",
      ),
      'targetLanguage?': type(
        "'es' | 'en' | 'lv' | 'nso' | 'zu' | 'ms' | 'id' | 'tn' | 'ur' | 'hi' | 'sw' | 'ro'",
      ),
    }),
  )
  .output(LanguagesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
