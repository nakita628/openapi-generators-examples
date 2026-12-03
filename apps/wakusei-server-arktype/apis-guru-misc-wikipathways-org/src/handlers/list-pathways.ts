import { os } from '@orpc/server'
import { type } from 'arktype'

export const getListPathways = os
  .route({
    method: 'GET',
    path: '/listPathways',
    tags: ['Pathway list', 'All functions'],
    description: 'listPathways',
    successDescription: 'everything ok',
  })
  .input(
    type({
      'organism?': type('string'),
      'format?': type("'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
