import { os } from '@orpc/server'
import * as v from 'valibot'
import { LanguagePackSchema } from '../components'

export const getLangLang = os
  .route({
    method: 'GET',
    path: '/lang/{lang}',
    tags: ['Miscellaneous'],
    description: 'returns the JSON language pack given the language code',
    successDescription: 'requested language pack',
  })
  .input(v.object({ lang: v.string() }))
  .output(v.partial(v.object({ data: LanguagePackSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
