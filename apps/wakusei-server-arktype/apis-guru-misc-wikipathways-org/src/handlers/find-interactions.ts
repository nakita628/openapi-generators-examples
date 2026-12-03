import { os } from '@orpc/server'
import { type } from 'arktype'

export const getFindInteractions = os
  .route({
    method: 'GET',
    path: '/findInteractions',
    tags: ['Search', 'All functions'],
    description: 'findInteractionsFind interactions defined in WikiPathways pathways.',
    successDescription: 'everything ok',
  })
  .input(
    type({
      query: type('string'),
      'format?': type("'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
