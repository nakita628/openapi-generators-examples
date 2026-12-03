import { os } from '@orpc/server'
import { type } from 'arktype'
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
      'name?': type('string'),
      'metro_area?': type('string'),
      'service_provider?': type('string'),
    }),
  )
  .output(type(MetroAreaNetworkSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetroAreaNetworksId = os
  .route({
    method: 'GET',
    path: '/metro-area-networks/{id}',
    tags: ['metro-area-networks'],
    description: 'Retrieve a MetroAreaNetwork',
    successDescription: 'MetroAreaNetwork',
  })
  .input(type({ id: type('string').describe('') }))
  .output(MetroAreaNetworkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
