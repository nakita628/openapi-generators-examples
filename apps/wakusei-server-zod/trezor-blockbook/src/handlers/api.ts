import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AddressSchema,
  AvailableVsCurrenciesSchema,
  BalanceHistorySchema,
  BlockFiltersSchema,
  BlockHashResponseSchema,
  BlockRawSchema,
  BlockSchema,
  ContractInfoResultSchema,
  FeeStatsSchema,
  FiatTickerSchema,
  LegacyObjectSchema,
  ResultStringResponseSchema,
  SendTransactionResponseSchema,
  SystemInfoSchema,
  TxSchema,
  UtxoSchema,
} from '../components'

export const getApiStatus = os
  .route({
    method: 'GET',
    path: '/api/status',
    tags: ['Status'],
    summary: 'Get Blockbook and backend status.',
    description:
      'Returns Blockbook sync state and connected backend metadata.\n\nLoad estimate: Low; constant-size status metadata.',
    successDescription: 'Current Blockbook and backend status.',
  })
  .output(SystemInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApi = os
  .route({
    method: 'GET',
    path: '/api/',
    tags: ['Status'],
    summary: 'Get status from the API index handler.',
    description:
      'Alias served by the same handler as /api/status on full public\ninterfaces.\n\nLoad estimate: Low; constant-size status metadata.',
    successDescription: 'Current Blockbook and backend status.',
  })
  .output(SystemInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2BlockIndexHeight = os
  .route({
    method: 'GET',
    path: '/api/v2/block-index/{height}',
    tags: ['Blocks'],
    summary: 'Get a block hash by height.',
    description:
      'Returns the block hash for a height on the backend main chain.\nBlockbook follows the backend main chain; after a rollback or reorg,\nheight lookups resolve to the current main-chain block.\n\nLoad estimate: Low; indexed height-to-hash lookup.',
    successDescription: 'Block hash at the requested height.',
  })
  .input(
    z.object({
      height: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      ),
    }),
  )
  .output(BlockHashResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2BlockBlockId = os
  .route({
    method: 'GET',
    path: '/api/v2/block/{blockId}',
    tags: ['Blocks'],
    summary: 'Get a block by height or hash.',
    description:
      'Returns block information with paged transactions. When full\ntransaction details are unavailable, the response can contain only\ntransaction ids.\n\nBlockbook follows the backend main chain. Height lookups always return\nthe current main-chain block. Hash lookups can return a block from\nanother fork only if the backend still keeps it.\n\nLoad estimate: Medium; grows mainly with block transaction count and\nrequested page.',
    successDescription: 'Block details.',
  })
  .input(
    z.object({
      blockId: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
    }),
  )
  .output(BlockSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2RawblockBlockId = os
  .route({
    method: 'GET',
    path: '/api/v2/rawblock/{blockId}',
    tags: ['Blocks'],
    summary: 'Get raw block hex.',
    description:
      'Returns raw serialized block data.\n\nLoad estimate: High for large blocks; payload size grows with the raw\nblock size.',
    successDescription: 'Raw block data.',
  })
  .input(z.object({ blockId: z.string() }))
  .output(BlockRawSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2BlockFilters = os
  .route({
    method: 'GET',
    path: '/api/v2/block-filters/',
    tags: ['Blocks'],
    summary: 'Get compact block filters.',
    description:
      'Returns compact block filters for the script type configured on this\nBlockbook instance. Provide either lastN or a from/to range. When to is\nomitted for a range, the current best height is used.\n\nLoad estimate: High for wide ranges; work and payload grow linearly\nwith the number of requested filters.',
    successDescription: 'Block filters keyed by block height.',
  })
  .input(
    z.object({
      scriptType: z.string(),
      lastN: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .exactOptional(),
      from: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      to: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
    }),
  )
  .output(BlockFiltersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TxTxid = os
  .route({
    method: 'GET',
    path: '/api/v2/tx/{txid}',
    tags: ['Transactions'],
    summary: 'Get a normalized transaction.',
    description:
      'Returns normalized transaction data with the same general structure for\nall supported coins. Coin-specific fields that do not fit the common\nshape are omitted here; use getTransactionSpecific for backend-native\nJSON.\n\nBitcoin-like confirmed transactions include blockHash, confirmations,\nblockTime, size/vsize, value/valueIn, fees, and hex. Unconfirmed\ntransactions can include confirmationETABlocks and\nconfirmationETASeconds.\n\nEthereum-like transactions have one vin and one vout, tokenTransfers,\nethereumSpecific execution data, and optional addressAliases. Parsed\ninput data is included when the 4byte signature can be resolved.\n\nFor mined transactions, blockTime is the block timestamp. For mempool\ntransactions, blockTime is when this Blockbook instance first learned\nabout the transaction and can differ between instances.\n\nLoad estimate: Medium; grows with inputs, outputs, token transfers,\naddress aliases, and spending=true extra lookups.',
    successDescription: 'Normalized transaction.',
  })
  .input(z.object({ txid: z.string(), spending: z.stringbool().exactOptional() }))
  .output(TxSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TxSpecificTxid = os
  .route({
    method: 'GET',
    path: '/api/v2/tx-specific/{txid}',
    tags: ['Transactions'],
    summary: 'Get blockchain-specific transaction JSON.',
    description:
      'Returns transaction data in the exact backend-specific format. Use this\nwhen a chain exposes fields that are intentionally absent from the\nnormalized Tx schema.\n\nLoad estimate: Medium; payload size depends on chain-specific fields\nand transaction complexity.',
    successDescription: 'Chain-specific transaction payload.',
  })
  .input(z.object({ txid: z.string() }))
  .output(z.any().meta({ description: 'Arbitrary chain-specific transaction payload.' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiRawtxTxid = os
  .route({
    method: 'GET',
    path: '/api/rawtx/{txid}',
    tags: ['Transactions'],
    summary: 'Get raw transaction hex.',
    description:
      'Unversioned public endpoint exposed by Blockbook for raw transaction\ndata.\n\nLoad estimate: Medium; payload size grows with raw transaction size.',
    successDescription: 'Raw transaction hex as a JSON string.',
  })
  .input(z.object({ txid: z.string() }))
  .output(z.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2SendtxHex = os
  .route({
    method: 'GET',
    path: '/api/v2/sendtx/{hex}',
    tags: ['Transactions'],
    summary: 'Broadcast a raw transaction using the path.',
    description:
      'Broadcasts hex-encoded raw transaction data. Prefer POST for large\npayloads.\n\nLoad estimate: High; validates and forwards to the backend, with cost\ngrowing with transaction size and backend mempool policy checks.',
    successDescription: 'Broadcast result.',
  })
  .input(z.object({ hex: z.string().regex(/^[0-9a-fA-F]+$/) }))
  .output(SendTransactionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV2Sendtx = os
  .route({
    method: 'POST',
    path: '/api/v2/sendtx/',
    tags: ['Transactions'],
    summary: 'Broadcast a raw transaction using the request body.',
    description:
      'Broadcasts hex-encoded raw transaction data from the request body. The\ntrailing slash is mandatory in the Blockbook handler. POST bodies are\nlimited to 8 MiB.\n\nLoad estimate: High; validates and forwards to the backend, with cost\ngrowing with transaction size and backend mempool policy checks.',
    successDescription: 'Broadcast result.',
  })
  .output(SendTransactionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2AddressAddress = os
  .route({
    method: 'GET',
    path: '/api/v2/address/{address}',
    tags: ['Accounts'],
    summary: 'Get address/account details.',
    description:
      'Returns balances and transactions of an address. Transactions are\nsorted by block height with newest blocks first. Response size is\ncontrolled by the details parameter.\n\nAt details=basic, mempool transactions are not aggregated:\nunconfirmedBalance, unconfirmedSending, and unconfirmedReceiving are\nomitted, and unconfirmedTxs reports the raw mempool index size for the\naddress.\n\nFor Bitcoin-type coins, immatureBalance is the part of balance held in\ncoinbase outputs that cannot be spent yet; it is omitted when zero.\n\nLoad estimate: Variable; basic is low, token/tokenBalances and\ntxids/txslight are medium, and txs can be high as it grows with\npageSize, transactions, token rows, filters, and protocol enrichment.',
    successDescription: 'Address/account details.',
  })
  .input(
    z.object({
      address: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      from: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      to: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      details: z
        .enum(['basic', 'tokens', 'tokenBalances', 'txids', 'txslight', 'txs'])
        .default('txids')
        .exactOptional(),
      filter: z
        .union([
          z.enum(['inputs', 'outputs']),
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          ),
        ])
        .exactOptional(),
      contract: z.string().exactOptional(),
      protocols: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: ['erc4626'] })),
          ),
        )
        .exactOptional(),
      secondary: z
        .string()
        .meta({ examples: ['usd'] })
        .exactOptional(),
      confirmedNonce: z.stringbool().exactOptional(),
    }),
  )
  .output(AddressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2XpubXpub = os
  .route({
    method: 'GET',
    path: '/api/v2/xpub/{xpub}',
    tags: ['Accounts'],
    summary: 'Get XPUB or descriptor account details.',
    description:
      "Returns balances and transactions of an XPUB or output descriptor for\nBitcoin-type coins. Transactions are sorted by block height with newest\nblocks first. URL-encode descriptors before placing them after /xpub/.\n\nBlockbook expects XPUBs at level 3 of the derivation path, for example\nm/purpose'/coin_type'/account'. It derives the remaining\nchange/address_index path. The BIP scheme is inferred from the XPUB\nprefix; unknown prefixes default to BIP44.\n\nSupported descriptors are pkh(xpub), sh(wpkh(xpub)), wpkh(xpub), and\ntr(xpub). Descriptors can include origin paths and change selectors\nsuch as <0;1> or {0,1}; when change is omitted, Blockbook defaults to\n<0;1>.\n\nimmatureBalance reports the part of balance held in coinbase outputs\nthat cannot be spent yet; it is omitted when zero.\n\nNote: usedTokens always reports the total number of used addresses for\nthe XPUB, regardless of the tokens query filter.\n\nLoad estimate: High for broad accounts; grows with derived addresses,\ngap, used address count, pageSize, transaction history, token rows, and\nprotocol enrichment.",
    successDescription: 'XPUB/descriptor account details.',
  })
  .input(
    z.object({
      xpub: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      from: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      to: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      details: z
        .enum(['basic', 'tokens', 'tokenBalances', 'txids', 'txslight', 'txs'])
        .default('txids')
        .exactOptional(),
      tokens: z.enum(['nonzero', 'used', 'derived']).default('nonzero').exactOptional(),
      filter: z
        .union([
          z.enum(['inputs', 'outputs']),
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          ),
        ])
        .exactOptional(),
      contract: z.string().exactOptional(),
      protocols: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: ['erc4626'] })),
          ),
        )
        .exactOptional(),
      secondary: z
        .string()
        .meta({ examples: ['usd'] })
        .exactOptional(),
      gap: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(10000),
        )
        .exactOptional(),
    }),
  )
  .output(AddressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2UtxoDescriptor = os
  .route({
    method: 'GET',
    path: '/api/v2/utxo/{descriptor}',
    tags: ['Accounts'],
    summary: 'Get UTXOs for an address, XPUB, or descriptor.',
    description:
      'Returns unspent outputs for an address, XPUB, or descriptor on\nBitcoin-type coins. By default both confirmed and unconfirmed UTXOs are\nreturned; confirmed=true filters out unconfirmed entries. Results are\nsorted by block height with newest entries first.\n\nUnconfirmed UTXOs omit height, have confirmations set to 0, and can\ninclude lockTime. XPUB and descriptor UTXOs also include address and\nderivation path when available. Coinbase UTXOs include coinbase=true\nonly up to the coinbase confirmation limit, currently 100 blocks.\n\nLoad estimate: Variable; address lookups are usually medium, while\nXPUB/descriptor lookups grow with gap, derived addresses, and UTXO\ncount.',
    successDescription: 'UTXO list.',
  })
  .input(
    z.object({
      descriptor: z.string(),
      confirmed: z.stringbool().exactOptional(),
      gap: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(10000),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(UtxoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2BalancehistoryDescriptor = os
  .route({
    method: 'GET',
    path: '/api/v2/balancehistory/{descriptor}',
    tags: ['Accounts'],
    summary: 'Get account balance history.',
    description:
      'Returns balance history points for an address, XPUB, or descriptor.\nfrom and to are Unix timestamps. groupBy is an aggregation interval in\nseconds and defaults to 3600. When fiatcurrency is omitted, rates can\ncontain all available currencies. sentToSelf is the amount sent from an\naddress to itself or within addresses of the same XPUB.\n\nLoad estimate: High; grows with account transaction history, time span,\ngrouping cardinality, fiat rate lookups, and XPUB/descriptor gap.',
    successDescription: 'Balance history points.',
  })
  .input(
    z.object({
      descriptor: z.string(),
      from: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      to: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      fiatcurrency: z
        .string()
        .meta({ examples: ['usd'] })
        .exactOptional(),
      groupBy: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .exactOptional(),
      gap: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(10000),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(BalanceHistorySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2ContractContract = os
  .route({
    method: 'GET',
    path: '/api/v2/contract/{contract}',
    tags: ['Contracts'],
    summary: 'Get contract metadata.',
    description:
      "Returns indexed token/contract metadata and optional current protocol\nenrichments such as ERC4626.\n\nblockHeight reflects the indexer's best block at request time.\nERC4626 fields under protocols.erc4626 are fetched through JSON-RPC\ncalls pinned to that exact blockHeight, so the ERC4626 values are a\nconsistent snapshot. If a vault is detected but the underlying asset\nmetadata cannot be resolved, protocols.erc4626 contains error and omits\nasset; callers must not derive fiat rates or human-unit exchange rates\nfrom such a partial response.\n\nLoad estimate: Medium; indexed metadata is cheap, but optional protocol\nenrichment can add backend RPC calls and token metadata lookups.",
    successDescription: 'Contract metadata.',
  })
  .input(
    z.object({
      contract: z.string(),
      currency: z
        .string()
        .meta({ examples: ['usd'] })
        .exactOptional(),
      protocols: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: ['erc4626'] })),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(ContractInfoResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2EstimatefeeBlocks = os
  .route({
    method: 'GET',
    path: '/api/v2/estimatefee/{blocks}',
    tags: ['Fees'],
    summary: 'Estimate a fee target.',
    description:
      'Returns backend fee estimation for the requested confirmation target.\n\nLoad estimate: Low; a small backend fee estimate lookup.',
    successDescription: 'Decimal fee estimate in chain base currency.',
  })
  .input(
    z.object({
      blocks: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      ),
      conservative: z.stringbool().default(true).exactOptional(),
    }),
  )
  .output(ResultStringResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2FeestatsBlockId = os
  .route({
    method: 'GET',
    path: '/api/v2/feestats/{blockId}',
    tags: ['Fees'],
    summary: 'Get fee statistics for a block.',
    description:
      'Returns fee statistics for transactions in one block.\n\nLoad estimate: Medium to high; grows with the number of transactions\nin the requested block.',
    successDescription: 'Fee statistics.',
  })
  .input(z.object({ blockId: z.string() }))
  .output(FeeStatsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Tickers = os
  .route({
    method: 'GET',
    path: '/api/v2/tickers/',
    tags: ['Fiat'],
    summary: 'Get current or historical fiat rates.',
    description:
      'Returns currency rates for the requested currency and date. If a rate\nis unavailable for the exact timestamp, the closest available rate can\nbe returned. Responses include the actual rate timestamp. Without a\ncurrency parameter, all available currencies can be returned. A rate of\n-1 marks an unavailable or invalid currency for that timestamp.\n\nLoad estimate: Low to medium; specific currency lookups are cheap,\nwhile omitted currency and token lookups increase response size.',
    successDescription: 'Fiat rate ticker.',
  })
  .input(
    z.object({
      currency: z
        .string()
        .meta({ examples: ['usd'] })
        .exactOptional(),
      timestamp: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      block: z.string().exactOptional(),
      token: z.string().exactOptional(),
    }),
  )
  .output(FiatTickerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2MultiTickers = os
  .route({
    method: 'GET',
    path: '/api/v2/multi-tickers/',
    tags: ['Fiat'],
    summary: 'Get fiat rates for multiple timestamps.',
    description:
      'Returns fiat rate tickers for a comma-separated list of Unix\ntimestamps.\n\nLoad estimate: Medium; work and payload grow linearly with timestamp\ncount, plus token/currency selection.',
    successDescription: 'Fiat rate tickers.',
  })
  .input(
    z.object({
      timestamp: z
        .string()
        .regex(/^[0-9]+(,[0-9]+)*$/)
        .meta({ examples: ['1710000000,1720000000'] }),
      currency: z
        .string()
        .meta({ examples: ['usd'] })
        .exactOptional(),
      token: z.string().exactOptional(),
    }),
  )
  .output(z.array(FiatTickerSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2TickersList = os
  .route({
    method: 'GET',
    path: '/api/v2/tickers-list/',
    tags: ['Fiat'],
    summary: 'Get currencies available for a timestamp.',
    description:
      'Returns available secondary currencies for a date together with the\nactual rate timestamp.\n\nLoad estimate: Low to medium; token lookups and wide currency lists\nincrease response size.',
    successDescription: 'Available currencies.',
  })
  .input(
    z.object({ timestamp: z.coerce.bigint().pipe(z.int64()), token: z.string().exactOptional() }),
  )
  .output(AvailableVsCurrenciesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BlockIndexHeight = os
  .route({
    method: 'GET',
    path: '/api/v1/block-index/{height}',
    tags: ['Legacy'],
    summary: 'Legacy get block hash by height.',
    description:
      'Bitcore Insight-compatible V1 route for Bitcoin-type coins.\n\nLoad estimate: Low; indexed height-to-hash lookup.',
    successDescription: 'Block hash at the requested height.',
  })
  .input(
    z.object({
      height: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      ),
    }),
  )
  .output(BlockHashResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TxTxid = os
  .route({
    method: 'GET',
    path: '/api/v1/tx/{txid}',
    tags: ['Legacy'],
    summary: 'Legacy get transaction.',
    description:
      'Bitcore Insight-compatible V1 transaction shape for Bitcoin-type\ncoins.\n\nLoad estimate: Medium; grows with inputs, outputs, scripts, and raw\ntransaction size.',
    successDescription: 'Legacy transaction payload.',
  })
  .input(z.object({ txid: z.string() }))
  .output(LegacyObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AddressAddress = os
  .route({
    method: 'GET',
    path: '/api/v1/address/{address}',
    tags: ['Legacy'],
    summary: 'Legacy get address.',
    description:
      'Bitcore Insight-compatible V1 address shape for Bitcoin-type coins.\n\nLoad estimate: Variable; grows with address transaction count and\nlegacy response expansion.',
    successDescription: 'Legacy address payload.',
  })
  .input(z.object({ address: z.string() }))
  .output(LegacyObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1UtxoAddress = os
  .route({
    method: 'GET',
    path: '/api/v1/utxo/{address}',
    tags: ['Legacy'],
    summary: 'Legacy get address UTXOs.',
    description:
      'Bitcore Insight-compatible V1 UTXO list for Bitcoin-type coins.\n\nLoad estimate: Medium; grows with the number of unspent outputs.',
    successDescription: 'Legacy UTXO list.',
  })
  .input(z.object({ address: z.string() }))
  .output(z.array(LegacyObjectSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BlockBlockId = os
  .route({
    method: 'GET',
    path: '/api/v1/block/{blockId}',
    tags: ['Legacy'],
    summary: 'Legacy get block by height or hash.',
    description:
      'Bitcore Insight-compatible V1 block shape for Bitcoin-type coins.\n\nLoad estimate: Medium to high; grows with block transaction count and\nlegacy payload size.',
    successDescription: 'Legacy block payload.',
  })
  .input(z.object({ blockId: z.string() }))
  .output(LegacyObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1EstimatefeeBlocks = os
  .route({
    method: 'GET',
    path: '/api/v1/estimatefee/{blocks}',
    tags: ['Legacy'],
    summary: 'Legacy estimate fee target.',
    description:
      'Bitcore Insight-compatible V1 fee estimate for Bitcoin-type coins.\n\nLoad estimate: Low; a small backend fee estimate lookup.',
    successDescription: 'Decimal fee estimate in chain base currency.',
  })
  .input(
    z.object({
      blocks: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      ),
    }),
  )
  .output(ResultStringResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SendtxHex = os
  .route({
    method: 'GET',
    path: '/api/v1/sendtx/{hex}',
    tags: ['Legacy'],
    summary: 'Legacy broadcast transaction using the path.',
    description:
      'Bitcore Insight-compatible V1 broadcast route for Bitcoin-type coins.\n\nLoad estimate: High; validates and forwards to the backend, with cost\ngrowing with transaction size and backend mempool policy checks.',
    successDescription: 'Broadcast result.',
  })
  .input(z.object({ hex: z.string().regex(/^[0-9a-fA-F]+$/) }))
  .output(SendTransactionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Sendtx = os
  .route({
    method: 'POST',
    path: '/api/v1/sendtx/',
    tags: ['Legacy'],
    summary: 'Legacy broadcast transaction using the request body.',
    description:
      'Bitcore Insight-compatible V1 broadcast route for Bitcoin-type coins.\n\nLoad estimate: High; validates and forwards to the backend, with cost\ngrowing with transaction size and backend mempool policy checks.',
    successDescription: 'Broadcast result.',
  })
  .output(SendTransactionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
