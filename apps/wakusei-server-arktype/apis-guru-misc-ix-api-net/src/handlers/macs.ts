import { os } from '@orpc/server'
import { type } from 'arktype'
import { MacAddressRequestSchema, MacAddressSchema } from '../components'

export const getMacs = os
  .route({
    method: 'GET',
    path: '/macs',
    tags: ['macs'],
    description: 'List all mac addresses managed by the authorized customer.',
    successDescription: 'List of: MAC-Address',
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
      'managing_account?': type('string'),
      'consuming_account?': type('string'),
      'external_ref?': type('string'),
      'network_service_config?': type('string'),
      'address?': type('string'),
      'assigned_at?': type('string'),
      'valid_not_before?': type('string'),
      'valid_not_after?': type('string'),
    }),
  )
  .output(type(MacAddressSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMacs = os
  .route({
    method: 'POST',
    path: '/macs',
    tags: ['macs'],
    description: 'Register a mac address.',
    successStatus: 201,
    successDescription: 'MAC-Address',
  })
  .input(MacAddressRequestSchema)
  .output(MacAddressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMacsId = os
  .route({
    method: 'GET',
    path: '/macs/{id}',
    tags: ['macs'],
    description: "Get a single mac address by it's id.",
    successDescription: 'MAC-Address',
  })
  .input(type({ id: type('string').describe('') }))
  .output(MacAddressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMacsId = os
  .route({
    method: 'DELETE',
    path: '/macs/{id}',
    tags: ['macs'],
    description: 'Remove a mac address.',
    successDescription: 'MAC-Address',
  })
  .input(type({ id: type('string').describe('') }))
  .output(MacAddressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
