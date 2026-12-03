import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  BroadcastTxRequestSchema,
  BroadcastTxResponseSchema,
  BurnTokenRequestSchema,
  BurnTokenResponseSchema,
  GetAddressInfoResponseSchema,
  GetTokenHoldersResponseSchema,
  GetTokenIdResponseSchema,
  GetTokenMetadataResponseSchema,
  GetTransactionInfoResponseSchema,
  IssueTokenRequestSchema,
  IssueTokenResponseSchema,
  SendTokenRequestSchema,
  SendTokenResponseSchema,
} from '../components'

export const getNtp1AddressinfoAddress = os
  .route({
    method: 'GET',
    path: '/ntp1/addressinfo/{address}',
    tags: ['NTP1'],
    summary: 'Information On a Neblio Address',
    description: 'Returns both NEBL and NTP1 token UTXOs held at the given address.\n',
    successDescription: 'An object with an array of UTXOs for this address',
  })
  .input(v.object({ address: v.string() }))
  .output(GetAddressInfoResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNtp1Broadcast = os
  .route({
    method: 'POST',
    path: '/ntp1/broadcast',
    tags: ['NTP1'],
    summary: 'Broadcasts a signed raw transaction to the network',
    description:
      'Broadcasts a signed raw transaction to the network. If successful returns the txid of the broadcast trasnaction.\n',
    successDescription: 'An object containing the TXID if the broadcast was successful',
  })
  .input(BroadcastTxRequestSchema)
  .output(BroadcastTxResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNtp1Burntoken = os
  .route({
    method: 'POST',
    path: '/ntp1/burntoken',
    tags: ['NTP1'],
    summary: 'Builds a transaction that burns an NTP1 Token',
    description:
      'Builds an unsigned raw transaction that burns an NTP1 token on the Neblio blockchain.\n',
    successDescription: 'An object representing the tx to burn the token',
  })
  .input(BurnTokenRequestSchema)
  .output(BurnTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNtp1Issue = os
  .route({
    method: 'POST',
    path: '/ntp1/issue',
    tags: ['NTP1'],
    summary: 'Builds a transaction that issues a new NTP1 Token',
    description:
      'Builds an unsigned raw transaction that issues a new NTP1 token on the Neblio blockchain.\n',
    successDescription: 'An object representing the token created',
  })
  .input(IssueTokenRequestSchema)
  .output(IssueTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNtp1Sendtoken = os
  .route({
    method: 'POST',
    path: '/ntp1/sendtoken',
    tags: ['NTP1'],
    summary: 'Builds a transaction that sends an NTP1 Token',
    description:
      'Builds an unsigned raw transaction that sends an NTP1 token on the Neblio blockchain.\n',
    successDescription: 'An object representing the tx to send the token',
  })
  .input(SendTokenRequestSchema)
  .output(SendTokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNtp1StakeholdersTokenid = os
  .route({
    method: 'GET',
    path: '/ntp1/stakeholders/{tokenid}',
    tags: ['NTP1'],
    summary: 'Get Addresses Holding a Token',
    description: 'Returns the the the addresses holding a token and how many tokens are held\n',
    successDescription: 'An object containing all of the addresses holding a token',
  })
  .input(v.object({ tokenid: v.string() }))
  .output(GetTokenHoldersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNtp1TokenidTokensymbol = os
  .route({
    method: 'GET',
    path: '/ntp1/tokenid/{tokensymbol}',
    tags: ['NTP1'],
    summary: 'Returns the tokenId representing a token',
    description:
      'Translates a token symbol to a tokenId if a token exists with that symbol on the network\n',
    successDescription:
      'Object containing the token symbol and ID, if token symbol does not exist on network, empty object is returned.',
  })
  .input(v.object({ tokensymbol: v.string() }))
  .output(GetTokenIdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNtp1TokenmetadataTokenid = os
  .route({
    method: 'GET',
    path: '/ntp1/tokenmetadata/{tokenid}',
    tags: ['NTP1'],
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

export const getNtp1TokenmetadataTokenidUtxo = os
  .route({
    method: 'GET',
    path: '/ntp1/tokenmetadata/{tokenid}/{utxo}',
    tags: ['NTP1'],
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

export const getNtp1TransactioninfoTxid = os
  .route({
    method: 'GET',
    path: '/ntp1/transactioninfo/{txid}',
    tags: ['NTP1'],
    summary: 'Information On an NTP1 Transaction',
    description: 'Returns detailed information regarding an NTP1 transaction.\n',
    successDescription: 'An object represending this transaction',
  })
  .input(v.object({ txid: v.string() }))
  .output(GetTransactionInfoResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
