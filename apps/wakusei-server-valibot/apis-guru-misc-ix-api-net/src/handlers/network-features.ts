import { os } from '@orpc/server'
import * as v from 'valibot'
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
      type: v.optional(v.literal('route_server')),
      required: v.optional(v.string()),
      network_service: v.optional(v.string()),
      name: v.optional(v.string()),
    }),
  )
  .output(v.array(NetworkFeatureSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworkFeaturesId = os
  .route({
    method: 'GET',
    path: '/network-features/{id}',
    tags: ['network-features'],
    description: "Get a single network feature by it's id.",
    successDescription: 'Polymorphic Network Feature',
  })
  .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
  .output(NetworkFeatureSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
