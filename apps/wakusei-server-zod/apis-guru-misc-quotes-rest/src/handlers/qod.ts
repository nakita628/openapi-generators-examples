import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      category: z.string().exactOptional(),
      language: z.string().default('en').exactOptional(),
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
    z.object({
      language: z.string().default('en').exactOptional(),
      detailed: z.stringbool().default(false).exactOptional(),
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
