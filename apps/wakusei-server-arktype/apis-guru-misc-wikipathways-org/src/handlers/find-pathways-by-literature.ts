import { os } from '@orpc/server'
import { type } from 'arktype'

export const getFindPathwaysByLiterature = os
  .route({
    method: 'GET',
    path: '/findPathwaysByLiterature',
    tags: ['Search', 'All functions'],
    description: 'findPathwaysByLiterature',
    successDescription: 'everything ok',
  })
  .input(
    type({
      query: type('string'),
      'format?': type("'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
