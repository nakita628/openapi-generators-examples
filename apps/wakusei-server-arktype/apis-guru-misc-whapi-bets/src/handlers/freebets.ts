import { os } from '@orpc/server'
import { type } from 'arktype'
import { FreeBetSchema } from '../components'

export const getFreebets = os
  .route({
    method: 'GET',
    path: '/freebets',
    tags: ['Bets'],
    summary: 'Returns available free bets',
    description: 'Retrieves the current free bets available for a customer.',
    successDescription: 'Success',
  })
  .input(
    type({
      'fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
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
  .output(FreeBetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
