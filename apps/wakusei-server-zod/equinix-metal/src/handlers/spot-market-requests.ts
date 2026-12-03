import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ id: z.uuid(), force_termination: z.stringbool().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
