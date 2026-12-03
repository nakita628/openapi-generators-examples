import { os } from '@orpc/server'
import { type } from 'arktype'
import { VirtualNetworkSchema } from '../components'

export const getVirtualNetworksId = os
  .route({
    method: 'GET',
    path: '/virtual-networks/{id}',
    tags: ['VLANs'],
    summary: 'Get a virtual network',
    description: 'Get a virtual network.',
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
  .output(VirtualNetworkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVirtualNetworksId = os
  .route({
    method: 'DELETE',
    path: '/virtual-networks/{id}',
    tags: ['VLANs'],
    summary: 'Delete a virtual network',
    description: 'Deletes a virtual network.',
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
  .output(VirtualNetworkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
