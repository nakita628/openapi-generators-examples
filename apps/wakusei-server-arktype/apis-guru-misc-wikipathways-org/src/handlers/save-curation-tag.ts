import { os } from '@orpc/server'
import { type } from 'arktype'

export const getSaveCurationTag = os
  .route({
    method: 'GET',
    path: '/saveCurationTag',
    tags: ['All functions', 'Write (create/update/delete)', 'Curation tags'],
    description: 'saveCurationTag',
    successDescription: 'everything ok',
  })
  .input(
    type({
      pwId: type('string'),
      tagName: type('string'),
      text: type('string'),
      revision: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      auth: type('string'),
      username: type('string'),
      'format?': type("'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
