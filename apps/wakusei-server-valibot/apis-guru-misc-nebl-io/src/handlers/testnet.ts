import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  BroadcastTxRequestSchema,
  BroadcastTxResponseSchema,
  BurnTokenRequestSchema,
  BurnTokenResponseSchema,
  GetAddressBalanceResponseSchema,
  GetAddressInfoResponseSchema,
  GetAddressResponseSchema,
  GetAddressTotalReceivedResponseSchema,
  GetAddressTotalSentResponseSchema,
  GetAddressUnconfirmedBalanceResponseSchema,
  GetAddressUtxosResponseSchema,
  GetBlockIndexResponseSchema,
  GetBlockResponseSchema,
  GetFaucetResponseSchema,
  GetRawTxResponseSchema,
  GetStatusResponseSchema,
  GetSyncResponseSchema,
  GetTokenHoldersResponseSchema,
  GetTokenIdResponseSchema,
  GetTokenMetadataResponseSchema,
  GetTransactionInfoResponseSchema,
  GetTxResponseSchema,
  GetTxsResponseSchema,
  IssueTokenRequestSchema,
  IssueTokenResponseSchema,
  SendTokenRequestSchema,
  SendTokenResponseSchema,
  SendTxRequestSchema,
} from '../components'

export const getTestnetFaucet = os
  .route({
    method: 'GET',
    path: '/testnet/faucet',
    tags: ['Testnet-Faucet'],
    summary: 'Withdraws testnet NEBL to the specified address',
    description:
      'Withdraw testnet NEBL to your Neblio Testnet address. By default amount is 1500000000 or 15 NEBL and has a max of 50 NEBL. Only 2 withdrawals allowed per 24 hour period.\n',
    successDescription: 'Object containing the transaction ID of the withdrawal.',
  })
  .input(
    v.object({
      address: v.string(),
      amount: v.optional(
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
  .output(GetFaucetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTestnetInsAddrAddress = os
  .route({
    method: 'GET',
    path: '/testnet/ins/addr/{address}',
    tags: ['Testnet-Insight'],
    summary: 'Returns address object',
    description: 'Returns NEBL address object containing information on a specific address',
    successDescription: 'Object containing address info',
  })
  .input(v.object({ address: v.string() }))
  .output(GetAddressResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTestnetInsAddrAddressBalance = os
  .route({
    method: 'GET',
    path: '/testnet/ins/addr/{address}/balance',
    tags: ['Testnet-Insight'],
    summary: 'Returns address balance in sats',
    description: 'Returns NEBL address balance in satoshis',
    successDescription: 'Address balance',
  })
  .input(v.object({ address: v.string() }))
  .output(GetAddressBalanceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTestnetInsAddrAddressTotalReceived = os
  .route({
    method: 'GET',
    path: '/testnet/ins/addr/{address}/totalReceived',
    tags: ['Testnet-Insight'],
    summary: 'Returns total received by address in sats',
    description: 'Returns total NEBL received by address in satoshis',
    successDescription: 'Total received by address',
  })
  .input(v.object({ address: v.string() }))
  .output(GetAddressTotalReceivedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTestnetInsAddrAddressTotalSent = os
  .route({
    method: 'GET',
    path: '/testnet/ins/addr/{address}/totalSent',
    tags: ['Testnet-Insight'],
    summary: 'Returns total sent by address in sats',
    description: 'Returns total NEBL sent by address in satoshis',
    successDescription: 'Total sent by address',
  })
  .input(v.object({ address: v.string() }))
  .output(GetAddressTotalSentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTestnetInsAddrAddressUnconfirmedBalance = os
  .route({
    method: 'GET',
    path: '/testnet/ins/addr/{address}/unconfirmedBalance',
    tags: ['Testnet-Insight'],
    summary: 'Returns address unconfirmed balance in sats',
    description: 'Returns NEBL address unconfirmed balance in satoshis',
    successDescription: 'Address unconfirmed balance',
  })
  .input(v.object({ address: v.string() }))
  .output(GetAddressUnconfirmedBalanceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTestnetInsAddrAddressUtxo = os
  .route({
    method: 'GET',
    path: '/testnet/ins/addr/{address}/utxo',
    tags: ['Testnet-Insight'],
    summary: 'Returns all UTXOs at a given address',
    description: 'Returns information on each Unspent Transaction Output contained at an address',
    successDescription: 'UTXOs at an address',
  })
  .input(v.object({ address: v.string() }))
  .output(GetAddressUtxosResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTestnetInsBlockIndexBlockindex = os
  .route({
    method: 'GET',
    path: '/testnet/ins/block-index/{blockindex}',
    tags: ['Testnet-Insight'],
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

export const getTestnetInsBlockBlockhash = os
  .route({
    method: 'GET',
    path: '/testnet/ins/block/{blockhash}',
    tags: ['Testnet-Insight'],
    summary: 'Returns information regarding a Neblio block',
    description: 'Returns blockchain data for a given block based upon the block hash',
    successDescription: 'Object containing all information on a blockchain block',
  })
  .input(v.object({ blockhash: v.string() }))
  .output(GetBlockResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTestnetInsRawtxTxid = os
  .route({
    method: 'GET',
    path: '/testnet/ins/rawtx/{txid}',
    tags: ['Testnet-Insight'],
    summary: 'Returns raw transaction hex',
    description: 'Returns raw transaction hex representing a NEBL transaction',
    successDescription: 'Object containing raw hex of transaction',
  })
  .input(v.object({ txid: v.string() }))
  .output(GetRawTxResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTestnetInsStatus = os
  .route({
    method: 'GET',
    path: '/testnet/ins/status',
    tags: ['Testnet-Insight'],
    summary: 'Utility API for calling several blockchain node functions',
    description:
      'Utility API for calling several blockchain node functions - getInfo, getDifficulty, getBestBlockHash, getLastBlockHash',
    successDescription: 'Function Response',
  })
  .input(v.object({ q: v.optional(v.string()) }))
  .output(GetStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTestnetInsSync = os
  .route({
    method: 'GET',
    path: '/testnet/ins/sync',
    tags: ['Testnet-Insight'],
    summary: 'Get node sync status',
    description: "Returns information on the node's sync progress",
    successDescription: 'Sync Info',
  })
  .output(GetSyncResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTestnetInsTxSend = os
  .route({
    method: 'POST',
    path: '/testnet/ins/tx/send',
    tags: ['Testnet-Insight'],
    summary: 'Broadcasts a signed raw transaction to the network (not NTP1 specific)',
    description:
      'Broadcasts a signed raw transaction to the network. If successful returns the txid of the broadcast trasnaction.\n',
    successDescription: 'An object containing the TXID if the broadcast was successful',
  })
  .input(SendTxRequestSchema)
  .output(BroadcastTxResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTestnetInsTxTxid = os
  .route({
    method: 'GET',
    path: '/testnet/ins/tx/{txid}',
    tags: ['Testnet-Insight'],
    summary: 'Returns transaction object',
    description: 'Returns NEBL transaction object representing a NEBL transaction',
    successDescription: 'Object containing transaction info',
  })
  .input(v.object({ txid: v.string() }))
  .output(GetTxResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTestnetInsTxs = os
  .route({
    method: 'GET',
    path: '/testnet/ins/txs',
    tags: ['Testnet-Insight'],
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

export const getTestnetNtp1AddressinfoAddress = os
  .route({
    method: 'GET',
    path: '/testnet/ntp1/addressinfo/{address}',
    tags: ['Testnet-NTP1'],
    summary: 'Information On a Neblio Address',
    description: 'Returns both NEBL and NTP1 token UTXOs held at the given address.\n',
    successDescription: 'An object with an array of UTXOs for this address',
  })
  .input(v.object({ address: v.string() }))
  .output(GetAddressInfoResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTestnetNtp1Broadcast = os
  .route({
    method: 'POST',
    path: '/testnet/ntp1/broadcast',
    tags: ['Testnet-NTP1'],
    summary: 'Broadcasts a signed raw transaction to the network',
    description:
      'Broadcasts a signed raw transaction to the network. If successful returns the txid of the broadcast trasnaction.\n',
    successDescription: 'An object containing the TXID if the broadcast was successful',
  })
  .input(BroadcastTxRequestSchema)
  .output(BroadcastTxResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTestnetNtp1Burntoken = os
  .route({
    method: 'POST',
    path: '/testnet/ntp1/burntoken',
    tags: ['Testnet-NTP1'],
    summary: 'Builds a transaction that burns an NTP1 Token',
    description:
      'Builds an unsigned raw transaction that burns an NTP1 token on the Neblio blockchain.\n',
    successDescription: 'An object representing the tx to burn the token',
  })
  .input(BurnTokenRequestSchema)
  .output(BurnTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTestnetNtp1Issue = os
  .route({
    method: 'POST',
    path: '/testnet/ntp1/issue',
    tags: ['Testnet-NTP1'],
    summary: 'Builds a transaction that issues a new NTP1 Token',
    description:
      'Builds an unsigned raw transaction that issues a new NTP1 token on the Neblio blockchain.\n',
    successDescription: 'An object representing the token created',
  })
  .input(IssueTokenRequestSchema)
  .output(IssueTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTestnetNtp1Sendtoken = os
  .route({
    method: 'POST',
    path: '/testnet/ntp1/sendtoken',
    tags: ['Testnet-NTP1'],
    summary: 'Builds a transaction that sends an NTP1 Token',
    description:
      'Builds an unsigned raw transaction that sends an NTP1 token on the Neblio blockchain.\n',
    successDescription: 'An object representing the tx to send the token',
  })
  .input(SendTokenRequestSchema)
  .output(SendTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTestnetNtp1StakeholdersTokenid = os
  .route({
    method: 'GET',
    path: '/testnet/ntp1/stakeholders/{tokenid}',
    tags: ['Testnet-NTP1'],
    summary: 'Get Addresses Holding a Token',
    description: 'Returns the the the addresses holding a token and how many tokens are held\n',
    successDescription: 'An object containing all of the addresses holding a token',
  })
  .input(v.object({ tokenid: v.string() }))
  .output(GetTokenHoldersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTestnetNtp1TokenidTokensymbol = os
  .route({
    method: 'GET',
    path: '/testnet/ntp1/tokenid/{tokensymbol}',
    tags: ['Testnet-NTP1'],
    summary: 'Returns the tokenId representing a token',
    description:
      'Translates a token symbol to a tokenId if a token exists with that symbol on the network\n',
    successDescription:
      'Object containing the token symbol and ID, if token symbol does not exist on network, empty object is returned.',
  })
  .input(v.object({ tokensymbol: v.string() }))
  .output(GetTokenIdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTestnetNtp1TokenmetadataTokenid = os
  .route({
    method: 'GET',
    path: '/testnet/ntp1/tokenmetadata/{tokenid}',
    tags: ['Testnet-NTP1'],
    summary: 'Get Metadata of Token',
    description: 'Returns the metadata associated with a token.\n',
    successDescription: 'An object containing the metadata of a token',
  })
  .input(
    v.object({
      tokenid: v.string(),
      verbosity: v.optional(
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
  .output(GetTokenMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTestnetNtp1TokenmetadataTokenidUtxo = os
  .route({
    method: 'GET',
    path: '/testnet/ntp1/tokenmetadata/{tokenid}/{utxo}',
    tags: ['Testnet-NTP1'],
    summary: 'Get UTXO Metadata of Token',
    description:
      'Returns the metadata associated with a token for that specific utxo instead of the issuance transaction.\n',
    successDescription: 'An object containing the metadata of a token for a UTXO',
  })
  .input(
    v.object({
      tokenid: v.string(),
      utxo: v.string(),
      verbosity: v.optional(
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
  .output(GetTokenMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTestnetNtp1TransactioninfoTxid = os
  .route({
    method: 'GET',
    path: '/testnet/ntp1/transactioninfo/{txid}',
    tags: ['Testnet-NTP1'],
    summary: 'Information On an NTP1 Transaction',
    description: 'Returns detailed information regarding an NTP1 transaction.\n',
    successDescription: 'An object represending this transaction',
  })
  .input(v.object({ txid: v.string() }))
  .output(GetTransactionInfoResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
