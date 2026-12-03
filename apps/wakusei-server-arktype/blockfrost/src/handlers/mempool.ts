import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  MempoolAddressesContentSchema,
  MempoolContentSchema,
  MempoolTxContentSchema,
} from '../components'

export const getMempool = os
  .route({
    method: 'GET',
    path: '/mempool',
    tags: ['Cardano » Mempool'],
    summary: 'Mempool',
    description:
      'Return transactions that are currently stored in Blockfrost mempool,\nwaiting to be included in a newly minted block.\nShows only transactions submitted via Blockfrost.io.\n\n<p>\n  <span class="hosted">Hosted</span> Endpoint only available for hosted variant.\n</p>\n',
    successDescription: 'Return the contents of the mempool',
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
  .output(MempoolContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMempoolHash = os
  .route({
    method: 'GET',
    path: '/mempool/{hash}',
    tags: ['Cardano » Mempool'],
    summary: 'Specific transaction in the mempool',
    description:
      'Return content of the requested transaction.\n\n<p>\n  <span class="hosted">Hosted</span> Endpoint only available for hosted variant.\n</p>\n',
    successDescription: 'Return the contents of the transaction.',
  })
  .input(type({ hash: type('string') }))
  .output(MempoolTxContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMempoolAddressesAddress = os
  .route({
    method: 'GET',
    path: '/mempool/addresses/{address}',
    tags: ['Cardano » Mempool'],
    summary: 'Mempool by address',
    description:
      'List of mempool transactions where at least one of the transaction inputs or outputs belongs to the address.\nShows only transactions submitted via Blockfrost.io.\n\n<p>\n  <span class="hosted">Hosted</span> Endpoint only available for hosted variant.\n</p>\n',
    successDescription: 'Return the contents of the mempool',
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
  .output(MempoolAddressesContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
