import { os } from '@orpc/server'
import * as z from 'zod'
import { NetworkFeatureSchema } from '../components'

export const getNetworkFeatures = os
  .route({
    method: 'GET',
    path: '/network-features',
    tags: ['network-features'],
    description: 'List available network features.',
    successDescription: 'List of: Polymorphic Network Feature',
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
      type: z.literal('route_server').exactOptional(),
      required: z.string().exactOptional(),
      network_service: z.string().exactOptional(),
      name: z.string().exactOptional(),
    }),
  )
  .output(z.array(NetworkFeatureSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworkFeaturesId = os
  .route({
    method: 'GET',
    path: '/network-features/{id}',
    tags: ['network-features'],
    description: "Get a single network feature by it's id.",
    successDescription: 'Polymorphic Network Feature',
  })
  .input(z.object({ id: z.string().meta({ description: '' }) }))
  .output(NetworkFeatureSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
