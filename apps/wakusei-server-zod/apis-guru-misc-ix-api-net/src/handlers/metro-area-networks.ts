import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      id: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .meta({ examples: ['id1,id2,id3'] }),
        )
        .exactOptional(),
      name: z.string().exactOptional(),
      metro_area: z.string().exactOptional(),
      service_provider: z.string().exactOptional(),
    }),
  )
  .output(z.array(MetroAreaNetworkSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetroAreaNetworksId = os
  .route({
    method: 'GET',
    path: '/metro-area-networks/{id}',
    tags: ['metro-area-networks'],
    description: 'Retrieve a MetroAreaNetwork',
    successDescription: 'MetroAreaNetwork',
  })
  .input(z.object({ id: z.string().meta({ description: '' }) }))
  .output(MetroAreaNetworkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
