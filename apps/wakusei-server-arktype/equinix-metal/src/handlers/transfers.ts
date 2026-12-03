import { os } from '@orpc/server'
import { type } from 'arktype'
import { TransferRequestSchema } from '../components'

export const getTransfersId = os
  .route({
    method: 'GET',
    path: '/transfers/{id}',
    tags: ['TransferRequests'],
    summary: 'View a transfer request',
    description: 'Returns a single transfer request.',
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
  .output(TransferRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTransfersId = os
  .route({
    method: 'PUT',
    path: '/transfers/{id}',
    tags: ['TransferRequests'],
    summary: 'Accept a transfer request',
    description: 'Accept a transfer request.',
    successStatus: 204,
    successDescription: 'no content',
  })
  .input(type({ id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTransfersId = os
  .route({
    method: 'DELETE',
    path: '/transfers/{id}',
    tags: ['TransferRequests'],
    summary: 'Decline a transfer request',
    description: 'Decline a transfer request.',
    successStatus: 204,
    successDescription: 'no content',
  })
  .input(type({ id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
