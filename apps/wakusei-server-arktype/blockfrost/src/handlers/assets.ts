import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AssetAddressesSchema,
  AssetHistorySchema,
  AssetPolicySchema,
  AssetSchema,
  AssetTransactionsSchema,
  AssetTxsSchema,
  AssetUtxoContentSchema,
  AssetsSchema,
} from '../components'

export const getAssets = os
  .route({
    method: 'GET',
    path: '/assets',
    tags: ['Cardano » Assets'],
    summary: 'Assets',
    description:
      'List of assets. If an asset is completely burned,\nit will stay on the list with quantity 0 (order of assets is immutable).\n',
    successDescription: 'Return list of assets',
  })
  .input(
    type({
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
  .output(AssetsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssetsAsset = os
  .route({
    method: 'GET',
    path: '/assets/{asset}',
    tags: ['Cardano » Assets'],
    summary: 'Specific asset',
    description: 'Information about a specific asset',
    successDescription: 'Return the information about a specific asset',
  })
  .input(type({ asset: type('string') }))
  .output(AssetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssetsAssetHistory = os
  .route({
    method: 'GET',
    path: '/assets/{asset}/history',
    tags: ['Cardano » Assets'],
    summary: 'Asset history',
    description: 'History of a specific asset',
    successDescription: 'Return the information about the history of a specific asset',
  })
  .input(
    type({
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
  .output(AssetHistorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssetsAssetTxs = os
  .route({
    method: 'GET',
    path: '/assets/{asset}/txs',
    tags: ['Cardano » Assets'],
    summary: 'Asset txs',
    description: 'List of a specific asset transactions',
    deprecated: true,
    successDescription: 'Return the information about the history of a specific asset',
  })
  .input(
    type({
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
  .output(AssetTxsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssetsAssetTransactions = os
  .route({
    method: 'GET',
    path: '/assets/{asset}/transactions',
    tags: ['Cardano » Assets'],
    summary: 'Asset transactions',
    description: 'List of a specific asset transactions',
    successDescription: 'Return the information about the history of a specific asset',
  })
  .input(
    type({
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
      'from?': type('string'),
      'to?': type('string'),
    }),
  )
  .output(AssetTransactionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssetsAssetAddresses = os
  .route({
    method: 'GET',
    path: '/assets/{asset}/addresses',
    tags: ['Cardano » Assets'],
    summary: 'Asset addresses',
    description: 'List of a addresses containing a specific asset',
    successDescription: 'Return the information about the history of a specific asset',
  })
  .input(
    type({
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
  .output(AssetAddressesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssetsAssetUtxos = os
  .route({
    method: 'GET',
    path: '/assets/{asset}/utxos',
    tags: ['Cardano » Assets'],
    summary: 'Asset UTXOs',
    description: 'List of unspent UTxOs containing the specified native asset.',
    successDescription: 'Return the UTXOs containing the specified asset',
  })
  .input(
    type({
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
      'from?': type('string'),
      'to?': type('string'),
    }),
  )
  .output(AssetUtxoContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssetsPolicyPolicyId = os
  .route({
    method: 'GET',
    path: '/assets/policy/{policy_id}',
    tags: ['Cardano » Assets'],
    summary: 'Assets of a specific policy',
    description: 'List of asset minted under a specific policy',
    successDescription: 'Return the information about a specific asset',
  })
  .input(
    type({
      policy_id: type('string'),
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
  .output(AssetPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
