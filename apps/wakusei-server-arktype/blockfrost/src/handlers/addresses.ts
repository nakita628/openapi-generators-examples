import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ address: type('string') }))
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
  .input(type({ address: type('string') }))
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
  .input(type({ address: type('string') }))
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
    type({
      address: type('string'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 21474836'),
      'order?': type("'asc' | 'desc'"),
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
    type({
      address: type('string'),
      asset: type('string'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 21474836'),
      'order?': type("'asc' | 'desc'"),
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
    type({
      address: type('string'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 21474836'),
      'order?': type("'asc' | 'desc'"),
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
    type({
      address: type('string'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 21474836'),
      'order?': type("'asc' | 'desc'"),
      'from?': type('string'),
      'to?': type('string'),
    }),
  )
  .output(AddressTransactionsContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
