import { os } from '@orpc/server'
import { type } from 'arktype'

export const getGetPathwayAs = os
  .route({
    method: 'GET',
    path: '/getPathwayAs',
    tags: ['Download', 'All functions'],
    description: 'getPathwayAsDownload a pathway in the specified file format.',
    successDescription: 'everything ok',
  })
  .input(
    type({
      fileType: type('string'),
      pwId: type('string'),
      'revision?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': type("'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
