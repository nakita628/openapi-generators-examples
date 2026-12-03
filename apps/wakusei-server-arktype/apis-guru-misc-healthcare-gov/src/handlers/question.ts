import { os } from '@orpc/server'
import { type } from 'arktype'

export const getQuestionPageNameMediaTypeExtension = os
  .route({
    method: 'GET',
    path: '/question/{pageName}{mediaTypeExtension}',
    description: 'Returns pages content.',
  })
  .input(type({ mediaTypeExtension: type("'.json'"), pageName: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
