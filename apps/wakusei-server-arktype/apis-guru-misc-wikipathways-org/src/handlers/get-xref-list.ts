import { os } from '@orpc/server'
import { type } from 'arktype'

export const getGetXrefList = os
  .route({
    method: 'GET',
    path: '/getXrefList',
    tags: ['Download', 'All functions'],
    description: 'getXrefList',
    successDescription: 'everything ok',
  })
  .input(
    type({
      pwId: type('string'),
      code: type('string'),
      'format?': type("'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
