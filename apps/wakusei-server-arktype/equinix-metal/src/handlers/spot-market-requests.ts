import { os } from '@orpc/server'
import { type } from 'arktype'
import { SpotMarketRequestSchema } from '../components'

export const getSpotMarketRequestsId = os
  .route({
    method: 'GET',
    path: '/spot-market-requests/{id}',
    tags: ['SpotMarket'],
    summary: 'Retrieve a spot market request',
    description: 'Returns a single spot market request',
    successDescription: 'ok',
  })
  .input(
    type({
      id: type('string.uuid'),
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
    }),
  )
  .output(SpotMarketRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpotMarketRequestsId = os
  .route({
    method: 'DELETE',
    path: '/spot-market-requests/{id}',
    tags: ['SpotMarket'],
    summary: 'Delete the spot market request',
    description: 'Deletes the spot market request.',
    successStatus: 204,
    successDescription: 'no content',
  })
  .input(
    type({
      id: type('string.uuid'),
      'force_termination?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
