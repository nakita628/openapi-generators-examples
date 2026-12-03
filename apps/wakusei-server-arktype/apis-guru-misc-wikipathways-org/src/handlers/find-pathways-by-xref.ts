import { os } from '@orpc/server'
import { type } from 'arktype'

export const getFindPathwaysByXref = os
  .route({
    method: 'GET',
    path: '/findPathwaysByXref',
    tags: ['All functions', 'Search'],
    description: 'findPathwaysByXref',
    successDescription: 'everything ok',
  })
  .input(
    type({
      ids: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('unknown[]'),
      ),
      'codes?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('unknown[]'),
      ),
      'format?': type("'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
