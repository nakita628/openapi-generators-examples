import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'cursor?': type('string'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(IpAddressEntitySchema).array())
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
    type({
      'cursor?': type('string'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(PublicIpAddressEntitySchema).array())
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
    type({
      'cursor?': type('string'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(PublicIpAddressEntitySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
