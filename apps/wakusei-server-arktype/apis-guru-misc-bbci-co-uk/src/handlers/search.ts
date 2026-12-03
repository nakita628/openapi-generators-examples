import { os } from '@orpc/server'
import { type } from 'arktype'
import { IblSchema } from '../components'

export const getSearch = os
  .route({
    method: 'GET',
    path: '/search',
    tags: ['Search'],
    summary: 'Search',
    description: 'Search',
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
