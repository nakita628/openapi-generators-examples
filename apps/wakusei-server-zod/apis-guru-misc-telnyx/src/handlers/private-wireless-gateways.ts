import { os } from '@orpc/server'
import * as z from 'zod'
import { PaginationMetaSchema, PrivateWirelessGatewaySchema } from '../components'

export const getPrivateWirelessGateways = os
  .route({
    method: 'GET',
    path: '/private_wireless_gateways',
    tags: ['Private Wireless Gateways'],
    summary: 'Get all Private Wireless Gateways',
    description: 'Get all Private Wireless Gateways belonging to the user.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      'page[number]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(20)
        .exactOptional(),
      'filter[name]': z.string().exactOptional(),
      'filter[ip_range]': z.string().exactOptional(),
      'filter[region_code]': z.string().exactOptional(),
      'filter[created_at]': z.string().exactOptional(),
      'filter[updated_at]': z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(PrivateWirelessGatewaySchema).exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPrivateWirelessGateways = os
  .route({
    method: 'POST',
    path: '/private_wireless_gateways',
    tags: ['Private Wireless Gateways'],
    summary: 'Create a Private Wireless Gateway',
    description:
      'Asynchronously create a Private Wireless Gateway for SIM cards for a previously created network.',
    successStatus: 202,
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z
        .string()
        .meta({
          description: 'The private wireless gateway name.',
          examples: ['My private wireless gateway'],
        }),
      network_id: z
        .uuid()
        .meta({
          description: 'The identification of the related network resource.',
          examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
        }),
    }),
  )
  .output(z.object({ data: PrivateWirelessGatewaySchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrivateWirelessGatewaysId = os
  .route({
    method: 'GET',
    path: '/private_wireless_gateways/{id}',
    tags: ['Private Wireless Gateways'],
    summary: 'Get a Private Wireless Gateway',
    description: 'Retrieve information about a Private Wireless Gateway.',
    successDescription: 'Successful response',
  })
  .input(z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }))
  .output(z.object({ data: PrivateWirelessGatewaySchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePrivateWirelessGatewaysId = os
  .route({
    method: 'DELETE',
    path: '/private_wireless_gateways/{id}',
    tags: ['Private Wireless Gateways'],
    summary: 'Delete a Private Wireless Gateway',
    description: 'Deletes the Private Wireless Gateway.',
    successDescription: 'Successful response',
  })
  .input(z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }))
  .output(z.object({ data: PrivateWirelessGatewaySchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
