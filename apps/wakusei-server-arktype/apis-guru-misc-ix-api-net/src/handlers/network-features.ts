import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'id?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'type?': type("'route_server'"),
      'required?': type('string'),
      'network_service?': type('string'),
      'name?': type('string'),
    }),
  )
  .output(type(NetworkFeatureSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworkFeaturesId = os
  .route({
    method: 'GET',
    path: '/network-features/{id}',
    tags: ['network-features'],
    description: "Get a single network feature by it's id.",
    successDescription: 'Polymorphic Network Feature',
  })
  .input(type({ id: type('string').describe('') }))
  .output(NetworkFeatureSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
