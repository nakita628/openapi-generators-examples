import { os } from '@orpc/server'
import { type } from 'arktype'

export const getGetPathwayHistory = os
  .route({
    method: 'GET',
    path: '/getPathwayHistory',
    tags: ['History', 'All functions'],
    description: 'getPathwayHistoryGet the revision history of a pathway.',
    successDescription: 'everything ok',
  })
  .input(
    type({
      pwId: type('string'),
      timestamp: type('string'),
      'format?': type("'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
