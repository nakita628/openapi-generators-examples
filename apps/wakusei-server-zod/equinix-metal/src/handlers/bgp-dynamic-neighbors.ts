import { os } from '@orpc/server'
import * as z from 'zod'
import { BgpDynamicNeighborSchema } from '../components'

export const getBgpDynamicNeighborsId = os
  .route({
    method: 'GET',
    path: '/bgp-dynamic-neighbors/{id}',
    tags: ['VRFs'],
    summary: 'Retrieve a BGP Dynamic Neighbor',
    description: 'Return a single BGP Dynamic Neighbor resource',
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
      exclude: z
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
  .output(BgpDynamicNeighborSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBgpDynamicNeighborsId = os
  .route({
    method: 'DELETE',
    path: '/bgp-dynamic-neighbors/{id}',
    tags: ['VRFs'],
    summary: 'Delete a VRF BGP Dynamic Neighbor',
    description: 'Trigger the removal of a BGP Neighbor range from a VRF',
    successStatus: 202,
    successDescription: 'Accepted',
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
      exclude: z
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
  .output(BgpDynamicNeighborSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
