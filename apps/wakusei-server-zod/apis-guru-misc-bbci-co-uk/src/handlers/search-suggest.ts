import { os } from '@orpc/server'
import * as z from 'zod'
import { IblSchema } from '../components'

export const getSearchSuggest = os
  .route({
    method: 'GET',
    path: '/search-suggest',
    tags: ['Search'],
    summary: 'Search-suggest',
    description: 'Search-suggest',
    successDescription: 'Default response',
  })
  .input(
    z.object({
      q: z.string(),
      lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']),
      rights: z.enum(['mobile', 'tv', 'web']).default('web'),
      availability: z.enum(['all', 'available']).default('available'),
    }),
  )
  .output(IblSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
