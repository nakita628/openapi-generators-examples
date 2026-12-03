import { os } from '@orpc/server'
import * as v from 'valibot'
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
      managing_account: v.optional(v.string()),
      consuming_account: v.optional(v.string()),
      external_ref: v.optional(v.string()),
      network_service_config: v.optional(v.string()),
      address: v.optional(v.string()),
      assigned_at: v.optional(v.string()),
      valid_not_before: v.optional(v.string()),
      valid_not_after: v.optional(v.string()),
    }),
  )
  .output(v.array(MacAddressSchema))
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
  .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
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
  .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
  .output(MacAddressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
