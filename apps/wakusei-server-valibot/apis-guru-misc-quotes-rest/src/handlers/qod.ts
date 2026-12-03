import { os } from '@orpc/server'
import * as v from 'valibot'
import { QuoteResponseSchema } from '../components'

export const getQod = os
  .route({
    method: 'GET',
    path: '/qod',
    tags: ['Quote of the day'],
    description:
      'Gets `Quote of the Day`. Optional `category` param determines the category of returned quote of the day\n',
    successDescription: '200  response',
  })
  .input(
    v.object({
      category: v.optional(v.string()),
      language: v.optional(v.optional(v.string(), 'en')),
    }),
  )
  .output(QuoteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQodCategories = os
  .route({
    method: 'GET',
    path: '/qod/categories',
    tags: ['Quote of the day'],
    description: 'Gets a list of `Quote of the Day` Categories.\n',
    successDescription: '200  response',
  })
  .input(
    v.object({
      language: v.optional(v.optional(v.string(), 'en')),
      detailed: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQodLanguages = os
  .route({
    method: 'GET',
    path: '/qod/languages',
    tags: ['Quote of the day'],
    description: 'Gets a list of supported languages for `Quote of the Day`. \n',
    successDescription: '200  response',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
