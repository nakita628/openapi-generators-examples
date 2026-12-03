import { os } from '@orpc/server'
import { type } from 'arktype'

export const getGetCurationTagHistory = os
  .route({
    method: 'GET',
    path: '/getCurationTagHistory',
    tags: ['All functions', 'History', 'Curation tags'],
    description: 'getCurationTagHistory',
    successDescription: 'everything ok',
  })
  .input(
    type({
      pwId: type('string'),
      'timestamp?': type('string'),
      'format?': type("'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
