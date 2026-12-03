import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(VirtualNetworkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
