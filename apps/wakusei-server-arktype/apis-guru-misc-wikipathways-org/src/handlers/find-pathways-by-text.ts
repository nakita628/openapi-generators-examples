import { os } from '@orpc/server'
import { type } from 'arktype'

export const getFindPathwaysByText = os
  .route({
    method: 'GET',
    path: '/findPathwaysByText',
    tags: ['All functions', 'Search'],
    description: 'findPathwaysByText',
    successDescription: 'everything ok',
  })
  .input(
    type({
      query: type('string'),
      'species?': type('string'),
      'format?': type("'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
