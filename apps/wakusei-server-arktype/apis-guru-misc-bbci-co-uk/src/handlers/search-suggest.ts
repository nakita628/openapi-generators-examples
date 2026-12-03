import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      q: type('string'),
      lang: type("'en' | 'cy' | 'ga' | 'gd' | 'pi'"),
      rights: type("'mobile' | 'tv' | 'web'"),
      availability: type("'all' | 'available'"),
    }),
  )
  .output(IblSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
