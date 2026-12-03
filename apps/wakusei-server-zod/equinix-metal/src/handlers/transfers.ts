import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      id: z.uuid(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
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
  .input(z.object({ id: z.uuid() }))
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
  .input(z.object({ id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
