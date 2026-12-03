import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      cursor: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(IpAddressEntitySchema))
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
    z.object({
      cursor: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(PublicIpAddressEntitySchema))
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
    z.object({
      cursor: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(PublicIpAddressEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
