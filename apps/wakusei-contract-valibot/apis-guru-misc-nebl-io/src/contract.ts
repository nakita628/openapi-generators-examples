import { oc } from '@orpc/contract'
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
  RpcRequestSchema,
  RpcResponseSchema,
  SendTokenRequestSchema,
  SendTokenResponseSchema,
  SendTxRequestSchema,
} from './components'

export const contract = {
  post: oc
    .route({
      method: 'POST',
      path: '/',
      tags: ['JSON-RPC'],
      summary: 'Send a JSON-RPC call to a localhost neblio-Qt or nebliod node',
      description:
        'Call any Neblio RPC command from the Neblio API libraries. Useful for signing transactions with a local node and other functions. Will not work from a browser due to CORS restrictions. Requires a node to be running locally at 127.0.0.1',
      successDescription: 'Object containing the JSON response from the Neblio node.',
    })
    .input(RpcRequestSchema)
    .output(RpcResponseSchema),
  getInsAddrAddress: oc
    .route({
      method: 'GET',
      path: '/ins/addr/{address}',
      tags: ['Insight'],
      summary: 'Returns address object',
      description: 'Returns NEBL address object containing information on a specific address',
      successDescription: 'Object containing address info',
    })
    .input(v.object({ address: v.string() }))
    .output(GetAddressResponseSchema),
  getInsAddrAddressBalance: oc
    .route({
      method: 'GET',
      path: '/ins/addr/{address}/balance',
      tags: ['Insight'],
      summary: 'Returns address balance in sats',
      description: 'Returns NEBL address balance in satoshis',
      successDescription: 'Address balance',
    })
    .input(v.object({ address: v.string() }))
    .output(GetAddressBalanceResponseSchema),
  getInsAddrAddressTotalReceived: oc
    .route({
      method: 'GET',
      path: '/ins/addr/{address}/totalReceived',
      tags: ['Insight'],
      summary: 'Returns total received by address in sats',
      description: 'Returns total NEBL received by address in satoshis',
      successDescription: 'Total received by address',
    })
    .input(v.object({ address: v.string() }))
    .output(GetAddressTotalReceivedResponseSchema),
  getInsAddrAddressTotalSent: oc
    .route({
      method: 'GET',
      path: '/ins/addr/{address}/totalSent',
      tags: ['Insight'],
      summary: 'Returns total sent by address in sats',
      description: 'Returns total NEBL sent by address in satoshis',
      successDescription: 'Total sent by address',
    })
    .input(v.object({ address: v.string() }))
    .output(GetAddressTotalSentResponseSchema),
  getInsAddrAddressUnconfirmedBalance: oc
    .route({
      method: 'GET',
      path: '/ins/addr/{address}/unconfirmedBalance',
      tags: ['Insight'],
      summary: 'Returns address unconfirmed balance in sats',
      description: 'Returns NEBL address unconfirmed balance in satoshis',
      successDescription: 'Address unconfirmed balance',
    })
    .input(v.object({ address: v.string() }))
    .output(GetAddressUnconfirmedBalanceResponseSchema),
  getInsAddrAddressUtxo: oc
    .route({
      method: 'GET',
      path: '/ins/addr/{address}/utxo',
      tags: ['Insight'],
      summary: 'Returns all UTXOs at a given address',
      description: 'Returns information on each Unspent Transaction Output contained at an address',
      successDescription: 'UTXOs at an address',
    })
    .input(v.object({ address: v.string() }))
    .output(GetAddressUtxosResponseSchema),
  getInsBlockIndexBlockindex: oc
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
    .output(GetBlockIndexResponseSchema),
  getInsBlockBlockhash: oc
    .route({
      method: 'GET',
      path: '/ins/block/{blockhash}',
      tags: ['Insight'],
      summary: 'Returns information regarding a Neblio block',
      description: 'Returns blockchain data for a given block based upon the block hash',
      successDescription: 'Object containing all information on a blockchain block',
    })
    .input(v.object({ blockhash: v.string() }))
    .output(GetBlockResponseSchema),
  getInsRawtxTxid: oc
    .route({
      method: 'GET',
      path: '/ins/rawtx/{txid}',
      tags: ['Insight'],
      summary: 'Returns raw transaction hex',
      description: 'Returns raw transaction hex representing a NEBL transaction',
      successDescription: 'Object containing raw hex of transaction',
    })
    .input(v.object({ txid: v.string() }))
    .output(GetRawTxResponseSchema),
  getInsStatus: oc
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
    .output(GetStatusResponseSchema),
  getInsSync: oc
    .route({
      method: 'GET',
      path: '/ins/sync',
      tags: ['Insight'],
      summary: 'Get node sync status',
      description: "Returns information on the node's sync progress",
      successDescription: 'Sync Info',
    })
    .output(GetSyncResponseSchema),
  postInsTxSend: oc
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
    .output(BroadcastTxResponseSchema),
  getInsTxTxid: oc
    .route({
      method: 'GET',
      path: '/ins/tx/{txid}',
      tags: ['Insight'],
      summary: 'Returns transaction object',
      description: 'Returns NEBL transaction object representing a NEBL transaction',
      successDescription: 'Object containing transaction info',
    })
    .input(v.object({ txid: v.string() }))
    .output(GetTxResponseSchema),
  getInsTxs: oc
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
    .output(GetTxsResponseSchema),
  getNtp1AddressinfoAddress: oc
    .route({
      method: 'GET',
      path: '/ntp1/addressinfo/{address}',
      tags: ['NTP1'],
      summary: 'Information On a Neblio Address',
      description: 'Returns both NEBL and NTP1 token UTXOs held at the given address.\n',
      successDescription: 'An object with an array of UTXOs for this address',
    })
    .input(v.object({ address: v.string() }))
    .output(GetAddressInfoResponseSchema),
  postNtp1Broadcast: oc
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
    .output(BroadcastTxResponseSchema),
  postNtp1Burntoken: oc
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
    .output(BurnTokenResponseSchema),
  postNtp1Issue: oc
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
    .output(IssueTokenResponseSchema),
  postNtp1Sendtoken: oc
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
    .output(SendTokenResponseSchema),
  getNtp1StakeholdersTokenid: oc
    .route({
      method: 'GET',
      path: '/ntp1/stakeholders/{tokenid}',
      tags: ['NTP1'],
      summary: 'Get Addresses Holding a Token',
      description: 'Returns the the the addresses holding a token and how many tokens are held\n',
      successDescription: 'An object containing all of the addresses holding a token',
    })
    .input(v.object({ tokenid: v.string() }))
    .output(GetTokenHoldersResponseSchema),
  getNtp1TokenidTokensymbol: oc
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
    .output(GetTokenIdResponseSchema),
  getNtp1TokenmetadataTokenid: oc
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
    .output(GetTokenMetadataResponseSchema),
  getNtp1TokenmetadataTokenidUtxo: oc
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
    .output(GetTokenMetadataResponseSchema),
  getNtp1TransactioninfoTxid: oc
    .route({
      method: 'GET',
      path: '/ntp1/transactioninfo/{txid}',
      tags: ['NTP1'],
      summary: 'Information On an NTP1 Transaction',
      description: 'Returns detailed information regarding an NTP1 transaction.\n',
      successDescription: 'An object represending this transaction',
    })
    .input(v.object({ txid: v.string() }))
    .output(GetTransactionInfoResponseSchema),
  getTestnetFaucet: oc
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
    .output(GetFaucetResponseSchema),
  getTestnetInsAddrAddress: oc
    .route({
      method: 'GET',
      path: '/testnet/ins/addr/{address}',
      tags: ['Testnet-Insight'],
      summary: 'Returns address object',
      description: 'Returns NEBL address object containing information on a specific address',
      successDescription: 'Object containing address info',
    })
    .input(v.object({ address: v.string() }))
    .output(GetAddressResponseSchema),
  getTestnetInsAddrAddressBalance: oc
    .route({
      method: 'GET',
      path: '/testnet/ins/addr/{address}/balance',
      tags: ['Testnet-Insight'],
      summary: 'Returns address balance in sats',
      description: 'Returns NEBL address balance in satoshis',
      successDescription: 'Address balance',
    })
    .input(v.object({ address: v.string() }))
    .output(GetAddressBalanceResponseSchema),
  getTestnetInsAddrAddressTotalReceived: oc
    .route({
      method: 'GET',
      path: '/testnet/ins/addr/{address}/totalReceived',
      tags: ['Testnet-Insight'],
      summary: 'Returns total received by address in sats',
      description: 'Returns total NEBL received by address in satoshis',
      successDescription: 'Total received by address',
    })
    .input(v.object({ address: v.string() }))
    .output(GetAddressTotalReceivedResponseSchema),
  getTestnetInsAddrAddressTotalSent: oc
    .route({
      method: 'GET',
      path: '/testnet/ins/addr/{address}/totalSent',
      tags: ['Testnet-Insight'],
      summary: 'Returns total sent by address in sats',
      description: 'Returns total NEBL sent by address in satoshis',
      successDescription: 'Total sent by address',
    })
    .input(v.object({ address: v.string() }))
    .output(GetAddressTotalSentResponseSchema),
  getTestnetInsAddrAddressUnconfirmedBalance: oc
    .route({
      method: 'GET',
      path: '/testnet/ins/addr/{address}/unconfirmedBalance',
      tags: ['Testnet-Insight'],
      summary: 'Returns address unconfirmed balance in sats',
      description: 'Returns NEBL address unconfirmed balance in satoshis',
      successDescription: 'Address unconfirmed balance',
    })
    .input(v.object({ address: v.string() }))
    .output(GetAddressUnconfirmedBalanceResponseSchema),
  getTestnetInsAddrAddressUtxo: oc
    .route({
      method: 'GET',
      path: '/testnet/ins/addr/{address}/utxo',
      tags: ['Testnet-Insight'],
      summary: 'Returns all UTXOs at a given address',
      description: 'Returns information on each Unspent Transaction Output contained at an address',
      successDescription: 'UTXOs at an address',
    })
    .input(v.object({ address: v.string() }))
    .output(GetAddressUtxosResponseSchema),
  getTestnetInsBlockIndexBlockindex: oc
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
    .output(GetBlockIndexResponseSchema),
  getTestnetInsBlockBlockhash: oc
    .route({
      method: 'GET',
      path: '/testnet/ins/block/{blockhash}',
      tags: ['Testnet-Insight'],
      summary: 'Returns information regarding a Neblio block',
      description: 'Returns blockchain data for a given block based upon the block hash',
      successDescription: 'Object containing all information on a blockchain block',
    })
    .input(v.object({ blockhash: v.string() }))
    .output(GetBlockResponseSchema),
  getTestnetInsRawtxTxid: oc
    .route({
      method: 'GET',
      path: '/testnet/ins/rawtx/{txid}',
      tags: ['Testnet-Insight'],
      summary: 'Returns raw transaction hex',
      description: 'Returns raw transaction hex representing a NEBL transaction',
      successDescription: 'Object containing raw hex of transaction',
    })
    .input(v.object({ txid: v.string() }))
    .output(GetRawTxResponseSchema),
  getTestnetInsStatus: oc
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
    .output(GetStatusResponseSchema),
  getTestnetInsSync: oc
    .route({
      method: 'GET',
      path: '/testnet/ins/sync',
      tags: ['Testnet-Insight'],
      summary: 'Get node sync status',
      description: "Returns information on the node's sync progress",
      successDescription: 'Sync Info',
    })
    .output(GetSyncResponseSchema),
  postTestnetInsTxSend: oc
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
    .output(BroadcastTxResponseSchema),
  getTestnetInsTxTxid: oc
    .route({
      method: 'GET',
      path: '/testnet/ins/tx/{txid}',
      tags: ['Testnet-Insight'],
      summary: 'Returns transaction object',
      description: 'Returns NEBL transaction object representing a NEBL transaction',
      successDescription: 'Object containing transaction info',
    })
    .input(v.object({ txid: v.string() }))
    .output(GetTxResponseSchema),
  getTestnetInsTxs: oc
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
    .output(GetTxsResponseSchema),
  getTestnetNtp1AddressinfoAddress: oc
    .route({
      method: 'GET',
      path: '/testnet/ntp1/addressinfo/{address}',
      tags: ['Testnet-NTP1'],
      summary: 'Information On a Neblio Address',
      description: 'Returns both NEBL and NTP1 token UTXOs held at the given address.\n',
      successDescription: 'An object with an array of UTXOs for this address',
    })
    .input(v.object({ address: v.string() }))
    .output(GetAddressInfoResponseSchema),
  postTestnetNtp1Broadcast: oc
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
    .output(BroadcastTxResponseSchema),
  postTestnetNtp1Burntoken: oc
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
    .output(BurnTokenResponseSchema),
  postTestnetNtp1Issue: oc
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
    .output(IssueTokenResponseSchema),
  postTestnetNtp1Sendtoken: oc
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
    .output(SendTokenResponseSchema),
  getTestnetNtp1StakeholdersTokenid: oc
    .route({
      method: 'GET',
      path: '/testnet/ntp1/stakeholders/{tokenid}',
      tags: ['Testnet-NTP1'],
      summary: 'Get Addresses Holding a Token',
      description: 'Returns the the the addresses holding a token and how many tokens are held\n',
      successDescription: 'An object containing all of the addresses holding a token',
    })
    .input(v.object({ tokenid: v.string() }))
    .output(GetTokenHoldersResponseSchema),
  getTestnetNtp1TokenidTokensymbol: oc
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
    .output(GetTokenIdResponseSchema),
  getTestnetNtp1TokenmetadataTokenid: oc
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
    .output(GetTokenMetadataResponseSchema),
  getTestnetNtp1TokenmetadataTokenidUtxo: oc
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
    .output(GetTokenMetadataResponseSchema),
  getTestnetNtp1TransactioninfoTxid: oc
    .route({
      method: 'GET',
      path: '/testnet/ntp1/transactioninfo/{txid}',
      tags: ['Testnet-NTP1'],
      summary: 'Information On an NTP1 Transaction',
      description: 'Returns detailed information regarding an NTP1 transaction.\n',
      successDescription: 'An object represending this transaction',
    })
    .input(v.object({ txid: v.string() }))
    .output(GetTransactionInfoResponseSchema),
}
