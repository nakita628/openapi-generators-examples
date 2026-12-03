import { os } from '@orpc/server'
import { type } from 'arktype'
import { LanguagePackSchema } from '../components'

export const getLangLang = os
  .route({
    method: 'GET',
    path: '/lang/{lang}',
    tags: ['Miscellaneous'],
    description: 'returns the JSON language pack given the language code',
    successDescription: 'requested language pack',
  })
  .input(type({ lang: type('string') }))
  .output(type({ 'data?': LanguagePackSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
