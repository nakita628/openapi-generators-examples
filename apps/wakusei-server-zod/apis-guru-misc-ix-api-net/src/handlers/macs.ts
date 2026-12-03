import { os } from '@orpc/server'
import * as z from 'zod'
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
      managing_account: z.string().exactOptional(),
      consuming_account: z.string().exactOptional(),
      external_ref: z.string().exactOptional(),
      network_service_config: z.string().exactOptional(),
      address: z.string().exactOptional(),
      assigned_at: z.string().exactOptional(),
      valid_not_before: z.string().exactOptional(),
      valid_not_after: z.string().exactOptional(),
    }),
  )
  .output(z.array(MacAddressSchema))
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
  .input(z.object({ id: z.string().meta({ description: '' }) }))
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
  .input(z.object({ id: z.string().meta({ description: '' }) }))
  .output(MacAddressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
