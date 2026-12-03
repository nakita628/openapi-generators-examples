import { os } from '@orpc/server'
import * as v from 'valibot'
import { MetroAreaNetworkSchema } from '../components'

export const getMetroAreaNetworks = os
  .route({
    method: 'GET',
    path: '/metro-area-networks',
    tags: ['metro-area-networks'],
    description: 'List all MetroAreaNetworks',
    successDescription: 'List of: MetroAreaNetwork',
  })
  .input(
    v.object({
      id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.metadata({ examples: ['id1,id2,id3'] }),
        ),
      ),
      name: v.optional(v.string()),
      metro_area: v.optional(v.string()),
      service_provider: v.optional(v.string()),
    }),
  )
  .output(v.array(MetroAreaNetworkSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetroAreaNetworksId = os
  .route({
    method: 'GET',
    path: '/metro-area-networks/{id}',
    tags: ['metro-area-networks'],
    description: 'Retrieve a MetroAreaNetwork',
    successDescription: 'MetroAreaNetwork',
  })
  .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
  .output(MetroAreaNetworkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
