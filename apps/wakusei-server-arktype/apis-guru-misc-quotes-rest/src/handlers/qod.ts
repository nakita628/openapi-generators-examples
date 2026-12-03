import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ 'category?': type('string'), 'language?': type('string') }))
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
    type({
      'language?': type('string'),
      'detailed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
