import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      'page[number]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      'page[size]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      'filter[name]': v.optional(v.string()),
      'filter[ip_range]': v.optional(v.string()),
      'filter[region_code]': v.optional(v.string()),
      'filter[created_at]': v.optional(v.string()),
      'filter[updated_at]': v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({ data: v.array(PrivateWirelessGatewaySchema), meta: PaginationMetaSchema }),
    ),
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
    v.object({
      name: v.pipe(
        v.string(),
        v.description('The private wireless gateway name.'),
        v.metadata({ examples: ['My private wireless gateway'] }),
      ),
      network_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The identification of the related network resource.'),
        v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      ),
    }),
  )
  .output(v.partial(v.object({ data: PrivateWirelessGatewaySchema })))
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
  .input(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      ),
    }),
  )
  .output(v.partial(v.object({ data: PrivateWirelessGatewaySchema })))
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
  .input(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      ),
    }),
  )
  .output(v.partial(v.object({ data: PrivateWirelessGatewaySchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
