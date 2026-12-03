import { os } from '@orpc/server'
import { type } from 'arktype'

export const getRemoveCurationTag = os
  .route({
    method: 'GET',
    path: '/removeCurationTag',
    tags: ['All functions', 'Search'],
    description: 'removeCurationTagRemove a curation tag from a pathway.',
    successDescription: 'everything ok',
  })
  .input(
    type({
      pwId: type('string'),
      tagName: type('string'),
      auth: type('string'),
      username: type('string'),
      'format?': type("'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
