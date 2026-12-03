import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ address: v.string() }))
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
  .input(v.object({ address: v.string() }))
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
  .input(v.object({ address: v.string() }))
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
    v.object({
      address: v.string(),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(21474836),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
    v.object({
      address: v.string(),
      asset: v.string(),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(21474836),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
    v.object({
      address: v.string(),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(21474836),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
    v.object({
      address: v.string(),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(21474836),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
      from: v.optional(v.string()),
      to: v.optional(v.string()),
    }),
  )
  .output(AddressTransactionsContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
