import { os } from '@orpc/server'
import * as v from 'valibot'
import { IpAddressEntitySchema, PublicIpAddressEntitySchema } from '../components'

export const getIpAddresses = os
  .route({
    method: 'GET',
    path: '/ip_addresses',
    tags: ['ip_addresses'],
    summary: 'List IP Addresses associated with the current site',
    description: 'List IP Addresses associated with the current site',
    successDescription: 'A list of IpAddresses objects.',
  })
  .input(
    v.object({
      cursor: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(v.array(IpAddressEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpAddressesExavaultReserved = os
  .route({
    method: 'GET',
    path: '/ip_addresses/exavault-reserved',
    tags: ['ip_addresses'],
    summary: 'List all possible public ExaVault IP addresses',
    description: 'List all possible public ExaVault IP addresses',
    successDescription: 'A list of IpAddresses objects.',
  })
  .input(
    v.object({
      cursor: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(v.array(PublicIpAddressEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpAddressesReserved = os
  .route({
    method: 'GET',
    path: '/ip_addresses/reserved',
    tags: ['ip_addresses'],
    summary: 'List all possible public IP addresses',
    description: 'List all possible public IP addresses',
    successDescription: 'A list of IpAddresses objects.',
  })
  .input(
    v.object({
      cursor: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(v.array(PublicIpAddressEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
