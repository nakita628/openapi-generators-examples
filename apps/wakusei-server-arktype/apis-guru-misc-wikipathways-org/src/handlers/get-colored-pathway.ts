import { os } from '@orpc/server'
import { type } from 'arktype'

export const getGetColoredPathway = os
  .route({
    method: 'GET',
    path: '/getColoredPathway',
    tags: ['All functions', 'Download'],
    description: 'getColoredPathwayGet a colored image version of the pathway.',
    successDescription: 'everything ok',
  })
  .input(
    type({
      pwId: type('string'),
      revision: type('string'),
      graphId: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('unknown[]'),
      ),
      color: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('unknown[]'),
      ),
      fileType: type('string'),
      'format?': type("'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
