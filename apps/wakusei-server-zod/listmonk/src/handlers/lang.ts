import { os } from '@orpc/server'
import * as z from 'zod'
import { LanguagePackSchema } from '../components'

export const getLangLang = os
  .route({
    method: 'GET',
    path: '/lang/{lang}',
    tags: ['Miscellaneous'],
    description: 'returns the JSON language pack given the language code',
    successDescription: 'requested language pack',
  })
  .input(z.object({ lang: z.string() }))
  .output(z.object({ data: LanguagePackSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
