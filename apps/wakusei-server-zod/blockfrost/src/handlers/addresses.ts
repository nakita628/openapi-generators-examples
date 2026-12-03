import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AddressContentExtendedSchema,
  AddressContentSchema,
  AddressContentTotalSchema,
  AddressTransactionsContentSchema,
  AddressTxsContentSchema,
  AddressUtxoContentSchema,
} from '../components'

export const getAddressesAddress = os
  .route({
    method: 'GET',
    path: '/addresses/{address}',
    tags: ['Cardano » Addresses'],
    summary: 'Specific address',
    description: 'Obtain information about a specific address.',
    successDescription: 'Return the address content.',
  })
  .input(z.object({ address: z.string() }))
  .output(AddressContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAddressesAddressExtended = os
  .route({
    method: 'GET',
    path: '/addresses/{address}/extended',
    tags: ['Cardano » Addresses'],
    summary: 'Extended information of a specific address',
    description: 'Obtain extended information about a specific address.\n',
    successDescription: 'Return the address content.',
  })
  .input(z.object({ address: z.string() }))
  .output(AddressContentExtendedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAddressesAddressTotal = os
  .route({
    method: 'GET',
    path: '/addresses/{address}/total',
    tags: ['Cardano » Addresses'],
    summary: 'Address details',
    description: 'Obtain details about an address.',
    successDescription: 'Return the Address details.',
  })
  .input(z.object({ address: z.string() }))
  .output(AddressContentTotalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAddressesAddressUtxos = os
  .route({
    method: 'GET',
    path: '/addresses/{address}/utxos',
    tags: ['Cardano » Addresses'],
    summary: 'Address UTXOs',
    description: 'UTXOs of the address.',
    successDescription: 'Return the address content',
  })
  .input(
    z.object({
      address: z.string(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(21474836),
        )
        .default(1)
        .exactOptional(),
      order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
    }),
  )
  .output(AddressUtxoContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAddressesAddressUtxosAsset = os
  .route({
    method: 'GET',
    path: '/addresses/{address}/utxos/{asset}',
    tags: ['Cardano » Addresses'],
    summary: 'Address UTXOs of a given asset',
    description: 'UTXOs of the address.',
    successDescription: 'Return the address content',
  })
  .input(
    z.object({
      address: z.string(),
      asset: z.string(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(21474836),
        )
        .default(1)
        .exactOptional(),
      order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
    }),
  )
  .output(AddressUtxoContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAddressesAddressTxs = os
  .route({
    method: 'GET',
    path: '/addresses/{address}/txs',
    tags: ['Cardano » Addresses'],
    summary: 'Address txs',
    description: 'Transactions on the address.',
    deprecated: true,
    successDescription: 'Return the address content',
  })
  .input(
    z.object({
      address: z.string(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(21474836),
        )
        .default(1)
        .exactOptional(),
      order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
    }),
  )
  .output(AddressTxsContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAddressesAddressTransactions = os
  .route({
    method: 'GET',
    path: '/addresses/{address}/transactions',
    tags: ['Cardano » Addresses'],
    summary: 'Address transactions',
    description: 'Transactions on the address.',
    successDescription: 'Return the address content',
  })
  .input(
    z.object({
      address: z.string(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(21474836),
        )
        .default(1)
        .exactOptional(),
      order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      from: z.string().exactOptional(),
      to: z.string().exactOptional(),
    }),
  )
  .output(AddressTransactionsContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
