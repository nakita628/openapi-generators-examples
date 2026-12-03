import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  BroadcastTxResponseSchema,
  GetAddressBalanceResponseSchema,
  GetAddressResponseSchema,
  GetAddressTotalReceivedResponseSchema,
  GetAddressTotalSentResponseSchema,
  GetAddressUnconfirmedBalanceResponseSchema,
  GetAddressUtxosResponseSchema,
  GetBlockIndexResponseSchema,
  GetBlockResponseSchema,
  GetRawTxResponseSchema,
  GetStatusResponseSchema,
  GetSyncResponseSchema,
  GetTxResponseSchema,
  GetTxsResponseSchema,
  SendTxRequestSchema,
} from '../components'

export const getInsAddrAddress = os
  .route({
    method: 'GET',
    path: '/ins/addr/{address}',
    tags: ['Insight'],
    summary: 'Returns address object',
    description: 'Returns NEBL address object containing information on a specific address',
    successDescription: 'Object containing address info',
  })
  .input(v.object({ address: v.string() }))
  .output(GetAddressResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInsAddrAddressBalance = os
  .route({
    method: 'GET',
    path: '/ins/addr/{address}/balance',
    tags: ['Insight'],
    summary: 'Returns address balance in sats',
    description: 'Returns NEBL address balance in satoshis',
    successDescription: 'Address balance',
  })
  .input(v.object({ address: v.string() }))
  .output(GetAddressBalanceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInsAddrAddressTotalReceived = os
  .route({
    method: 'GET',
    path: '/ins/addr/{address}/totalReceived',
    tags: ['Insight'],
    summary: 'Returns total received by address in sats',
    description: 'Returns total NEBL received by address in satoshis',
    successDescription: 'Total received by address',
  })
  .input(v.object({ address: v.string() }))
  .output(GetAddressTotalReceivedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInsAddrAddressTotalSent = os
  .route({
    method: 'GET',
    path: '/ins/addr/{address}/totalSent',
    tags: ['Insight'],
    summary: 'Returns total sent by address in sats',
    description: 'Returns total NEBL sent by address in satoshis',
    successDescription: 'Total sent by address',
  })
  .input(v.object({ address: v.string() }))
  .output(GetAddressTotalSentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInsAddrAddressUnconfirmedBalance = os
  .route({
    method: 'GET',
    path: '/ins/addr/{address}/unconfirmedBalance',
    tags: ['Insight'],
    summary: 'Returns address unconfirmed balance in sats',
    description: 'Returns NEBL address unconfirmed balance in satoshis',
    successDescription: 'Address unconfirmed balance',
  })
  .input(v.object({ address: v.string() }))
  .output(GetAddressUnconfirmedBalanceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInsAddrAddressUtxo = os
  .route({
    method: 'GET',
    path: '/ins/addr/{address}/utxo',
    tags: ['Insight'],
    summary: 'Returns all UTXOs at a given address',
    description: 'Returns information on each Unspent Transaction Output contained at an address',
    successDescription: 'UTXOs at an address',
  })
  .input(v.object({ address: v.string() }))
  .output(GetAddressUtxosResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInsBlockIndexBlockindex = os
  .route({
    method: 'GET',
    path: '/ins/block-index/{blockindex}',
    tags: ['Insight'],
    summary: 'Returns block hash of block',
    description: 'Returns the block hash of a block at a given block index',
    successDescription: 'Object containing block hash',
  })
  .input(
    v.object({
      blockindex: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  )
  .output(GetBlockIndexResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInsBlockBlockhash = os
  .route({
    method: 'GET',
    path: '/ins/block/{blockhash}',
    tags: ['Insight'],
    summary: 'Returns information regarding a Neblio block',
    description: 'Returns blockchain data for a given block based upon the block hash',
    successDescription: 'Object containing all information on a blockchain block',
  })
  .input(v.object({ blockhash: v.string() }))
  .output(GetBlockResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInsRawtxTxid = os
  .route({
    method: 'GET',
    path: '/ins/rawtx/{txid}',
    tags: ['Insight'],
    summary: 'Returns raw transaction hex',
    description: 'Returns raw transaction hex representing a NEBL transaction',
    successDescription: 'Object containing raw hex of transaction',
  })
  .input(v.object({ txid: v.string() }))
  .output(GetRawTxResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInsStatus = os
  .route({
    method: 'GET',
    path: '/ins/status',
    tags: ['Insight'],
    summary: 'Utility API for calling several blockchain node functions',
    description:
      'Utility API for calling several blockchain node functions - getInfo, getDifficulty, getBestBlockHash, getLastBlockHash',
    successDescription: 'Function Response',
  })
  .input(v.object({ q: v.optional(v.string()) }))
  .output(GetStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInsSync = os
  .route({
    method: 'GET',
    path: '/ins/sync',
    tags: ['Insight'],
    summary: 'Get node sync status',
    description: "Returns information on the node's sync progress",
    successDescription: 'Sync Info',
  })
  .output(GetSyncResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInsTxSend = os
  .route({
    method: 'POST',
    path: '/ins/tx/send',
    tags: ['Insight'],
    summary: 'Broadcasts a signed raw transaction to the network (not NTP1 specific)',
    description:
      'Broadcasts a signed raw transaction to the network. If successful returns the txid of the broadcast trasnaction.\n',
    successDescription: 'An object containing the TXID if the broadcast was successful',
  })
  .input(SendTxRequestSchema)
  .output(BroadcastTxResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInsTxTxid = os
  .route({
    method: 'GET',
    path: '/ins/tx/{txid}',
    tags: ['Insight'],
    summary: 'Returns transaction object',
    description: 'Returns NEBL transaction object representing a NEBL transaction',
    successDescription: 'Object containing transaction info',
  })
  .input(v.object({ txid: v.string() }))
  .output(GetTxResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInsTxs = os
  .route({
    method: 'GET',
    path: '/ins/txs',
    tags: ['Insight'],
    summary: 'Get transactions by block or address',
    description: 'Returns all transactions by block or address',
    successDescription: 'List of transactions',
  })
  .input(
    v.object({
      address: v.optional(v.string()),
      block: v.optional(v.string()),
      pageNum: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
    }),
  )
  .output(GetTxsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
