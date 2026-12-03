import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .output(BgpDynamicNeighborSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
