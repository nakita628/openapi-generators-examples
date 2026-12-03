import { os } from '@orpc/server'
import { type } from 'arktype'
import { IblSchema } from '../components'

export const getHomeHighlights = os
  .route({
    method: 'GET',
    path: '/home/highlights',
    tags: ['Programmes (TLEOs)'],
    summary: 'Get programme highlights',
    description: 'Get programme highlights',
    successDescription: 'Default response',
  })
  .input(
    type({
      lang: type("'en' | 'cy' | 'ga' | 'gd' | 'pi'"),
      rights: type("'mobile' | 'tv' | 'web'"),
      availability: type("'all' | 'available'"),
      'mixin?': type("'live' | 'promotions'"),
    }),
  )
  .output(IblSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
