import { os } from '@orpc/server'
import { type } from 'arktype'

export const getIncidents = os
  .route({
    method: 'GET',
    path: '/incidents',
    tags: ['Incidents'],
    summary: 'Retrieve the number of incidents',
    description: 'Retrieve the number of incidents.',
    successDescription: 'ok',
  })
  .input(
    type({
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'exclude?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
