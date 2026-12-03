import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
