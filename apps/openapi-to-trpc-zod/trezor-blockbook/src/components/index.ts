import * as z from 'zod'

export const LegacyObjectSchema = z
  .any()
  .meta({
    description: 'Legacy Bitcore Insight-compatible payload. Use API V2 for stable typed schemas.',
  })

export type LegacyObjectSchema = z.infer<typeof LegacyObjectSchema>

export const ErrorResponseSchema = z.object({
  error: z.string().meta({ description: 'Human-readable error message.' }),
})

export type ErrorResponseSchema = z.infer<typeof ErrorResponseSchema>

export const AmountStringSchema = z
  .string()
  .regex(/^-?[0-9]+$/)
  .meta({
    description: 'Integer amount in the lowest chain denomination, encoded as a string.',
    examples: ['100000000', '17177839694340'],
  })

export type AmountStringSchema = z.infer<typeof AmountStringSchema>

export const TokenStandardSchema = z
  .enum([
    '',
    'XPUBAddress',
    'ERC20',
    'ERC721',
    'ERC1155',
    'BEP20',
    'BEP721',
    'BEP1155',
    'TRC20',
    'TRC721',
    'TRC1155',
  ])
  .meta({ description: 'Token standard name. Empty string means no token standard is known.' })

export type TokenStandardSchema = z.infer<typeof TokenStandardSchema>

export const BlockHashResponseSchema = z.object({ blockHash: z.string() })

export type BlockHashResponseSchema = z.infer<typeof BlockHashResponseSchema>

export const ResultStringResponseSchema = z.object({
  result: z
    .string()
    .meta({ description: 'Result string, usually a decimal amount in chain base currency.' }),
})

export type ResultStringResponseSchema = z.infer<typeof ResultStringResponseSchema>

export const SendTransactionResponseSchema = z.object({
  result: z.string().meta({ description: 'Broadcast transaction id/hash.' }),
})

export type SendTransactionResponseSchema = z.infer<typeof SendTransactionResponseSchema>

export const AddressAliasSchema = z.object({
  Type: z.string().exactOptional(),
  Alias: z.string().exactOptional(),
})

export type AddressAliasSchema = z.infer<typeof AddressAliasSchema>

export const AddressAliasesSchema = z.record(z.string(), AddressAliasSchema)

export type AddressAliasesSchema = z.infer<typeof AddressAliasesSchema>

export const MultiTokenValueSchema = z.object({
  id: AmountStringSchema.exactOptional(),
  value: AmountStringSchema.exactOptional(),
})

export type MultiTokenValueSchema = z.infer<typeof MultiTokenValueSchema>

export const TokenTransferSchema = z.object({
  type: TokenStandardSchema.meta({ deprecated: true }),
  standard: TokenStandardSchema,
  from: z.string(),
  to: z.string(),
  contract: z.string(),
  name: z.string().exactOptional(),
  symbol: z.string().exactOptional(),
  decimals: z.int(),
  value: AmountStringSchema.exactOptional(),
  multiTokenValues: z.array(MultiTokenValueSchema).exactOptional(),
})

export type TokenTransferSchema = z.infer<typeof TokenTransferSchema>

export const VinSchema = z.object({
  txid: z.string().exactOptional(),
  vout: z.int().min(0).exactOptional(),
  sequence: z.int().exactOptional(),
  n: z.int().min(0),
  addresses: z.array(z.string()).exactOptional(),
  isAddress: z.boolean(),
  isOwn: z.boolean().exactOptional(),
  value: AmountStringSchema.exactOptional(),
  hex: z.string().exactOptional(),
  asm: z.string().exactOptional(),
  coinbase: z.string().exactOptional(),
})

export type VinSchema = z.infer<typeof VinSchema>

export const VoutSchema = z.object({
  value: AmountStringSchema.exactOptional(),
  n: z.int().min(0),
  spent: z.boolean().exactOptional(),
  spentTxId: z.string().exactOptional(),
  spentIndex: z.int().exactOptional(),
  spentHeight: z.int().exactOptional(),
  hex: z.string().exactOptional(),
  asm: z.string().exactOptional(),
  addresses: z.xor([z.array(z.string()), z.null()]),
  isAddress: z.boolean(),
  isOwn: z.boolean().exactOptional(),
  type: z.string().exactOptional(),
})

export type VoutSchema = z.infer<typeof VoutSchema>

export const EthereumInternalTransferSchema = z.object({
  type: z.int(),
  from: z.string(),
  to: z.string(),
  value: AmountStringSchema.exactOptional(),
})

export type EthereumInternalTransferSchema = z.infer<typeof EthereumInternalTransferSchema>

export const EthereumParsedInputParamSchema = z.object({
  type: z.string(),
  values: z.array(z.string()).exactOptional(),
})

export type EthereumParsedInputParamSchema = z.infer<typeof EthereumParsedInputParamSchema>

export const EthereumParsedInputDataSchema = z.object({
  methodId: z.string().meta({ description: 'First 4 bytes of the input data.' }),
  name: z.string().meta({ description: 'Parsed function name when recognized.' }),
  function: z
    .string()
    .meta({ description: 'Full function signature when recognized.' })
    .exactOptional(),
  params: z.array(EthereumParsedInputParamSchema).exactOptional(),
  parsedDataTruncated: z
    .boolean()
    .meta({
      description:
        'True when input data exceeded the parse-size budget and parameters were not decoded.',
    })
    .exactOptional(),
})

export type EthereumParsedInputDataSchema = z.infer<typeof EthereumParsedInputDataSchema>

export const EthereumSpecificSchema = z.object({
  type: z.int().exactOptional(),
  createdContract: z.string().exactOptional(),
  status: z.int().meta({ description: '1 success, 0 failed, -1 pending.' }),
  error: z.string().exactOptional(),
  nonce: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  gasLimit: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  gasUsed: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  gasPrice: AmountStringSchema.exactOptional(),
  effectiveGasPrice: AmountStringSchema.exactOptional(),
  maxPriorityFeePerGas: AmountStringSchema.exactOptional(),
  maxFeePerGas: AmountStringSchema.exactOptional(),
  baseFeePerGas: AmountStringSchema.exactOptional(),
  l1Fee: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  l1FeeScalar: z.string().exactOptional(),
  l1GasPrice: AmountStringSchema.exactOptional(),
  l1GasUsed: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  data: z.string().exactOptional(),
  parsedData: EthereumParsedInputDataSchema.exactOptional(),
  internalTransfers: z.array(EthereumInternalTransferSchema).exactOptional(),
})

export type EthereumSpecificSchema = z.infer<typeof EthereumSpecificSchema>

export const TxChainExtraDataSchema = z.object({
  payloadType: z
    .string()
    .meta({
      description: 'Discriminator for normalized chain-specific payloads, for example tron.',
    }),
  payload: z.any().exactOptional(),
})

export type TxChainExtraDataSchema = z.infer<typeof TxChainExtraDataSchema>

export const AccountChainExtraDataSchema = z.object({
  payloadType: z.string(),
  payload: z.any().exactOptional(),
})

export type AccountChainExtraDataSchema = z.infer<typeof AccountChainExtraDataSchema>

export const TxSchema = z.object({
  txid: z.string(),
  version: z.int().exactOptional(),
  lockTime: z.int().exactOptional(),
  vin: z.array(VinSchema),
  vout: z.array(VoutSchema),
  blockHash: z.string().exactOptional(),
  blockHeight: z.int().meta({ description: '-1 for unconfirmed transactions.' }),
  confirmations: z.int().min(0),
  confirmationETABlocks: z.int().exactOptional(),
  confirmationETASeconds: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  blockTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  size: z.int().exactOptional(),
  vsize: z.int().exactOptional(),
  value: AmountStringSchema.exactOptional(),
  valueIn: AmountStringSchema.exactOptional(),
  fees: AmountStringSchema.exactOptional(),
  hex: z.string().exactOptional(),
  rbf: z.boolean().exactOptional(),
  coinSpecificData: z
    .any()
    .meta({ description: 'Raw blockchain-specific transaction data.' })
    .exactOptional(),
  chainExtraData: TxChainExtraDataSchema.exactOptional(),
  tokenTransfers: z.array(TokenTransferSchema).exactOptional(),
  ethereumSpecific: EthereumSpecificSchema.exactOptional(),
  addressAliases: AddressAliasesSchema.exactOptional(),
})

export type TxSchema = z.infer<typeof TxSchema>

export const FeeStatsSchema = z.object({
  txCount: z.int(),
  totalFeesSat: AmountStringSchema.exactOptional(),
  averageFeePerKb: z.number(),
  decilesFeePerKb: z.array(z.number()),
})

export type FeeStatsSchema = z.infer<typeof FeeStatsSchema>

export const Erc4626TokenMetadataSchema = z.object({
  contract: z.string(),
  name: z.string().exactOptional(),
  symbol: z.string().exactOptional(),
  decimals: z.int(),
})

export type Erc4626TokenMetadataSchema = z.infer<typeof Erc4626TokenMetadataSchema>

export const Erc4626TokenSchema = z.object({
  asset: Erc4626TokenMetadataSchema.exactOptional(),
  share: Erc4626TokenMetadataSchema.exactOptional(),
  totalAssets: AmountStringSchema.exactOptional(),
  convertToAssets1Share: AmountStringSchema.exactOptional(),
  convertToShares1Asset: AmountStringSchema.exactOptional(),
  previewDeposit1Asset: AmountStringSchema.exactOptional(),
  previewRedeem1Share: AmountStringSchema.exactOptional(),
  error: z.string().exactOptional(),
})

export type Erc4626TokenSchema = z.infer<typeof Erc4626TokenSchema>

export const ContractInfoProtocolsSchema = z.object({ erc4626: Erc4626TokenSchema.exactOptional() })

export type ContractInfoProtocolsSchema = z.infer<typeof ContractInfoProtocolsSchema>

export const ContractInfoRatesSchema = z.object({
  baseRate: z.number().exactOptional(),
  currency: z.string().exactOptional(),
  secondaryRate: z.number().exactOptional(),
})

export type ContractInfoRatesSchema = z.infer<typeof ContractInfoRatesSchema>

export const ContractInfoResultSchema = z.object({
  type: TokenStandardSchema.meta({ deprecated: true }),
  standard: TokenStandardSchema,
  contract: z.string(),
  name: z.string(),
  symbol: z.string(),
  decimals: z.int(),
  createdInBlock: z.int().exactOptional(),
  destructedInBlock: z.int().exactOptional(),
  rates: ContractInfoRatesSchema.exactOptional(),
  protocols: ContractInfoProtocolsSchema.exactOptional(),
  blockHeight: z.int(),
})

export type ContractInfoResultSchema = z.infer<typeof ContractInfoResultSchema>

export const TokenSchema = z.object({
  type: TokenStandardSchema.meta({ deprecated: true }),
  standard: TokenStandardSchema,
  name: z.string(),
  path: z.string().exactOptional(),
  contract: z.string().exactOptional(),
  transfers: z.int(),
  symbol: z.string().exactOptional(),
  decimals: z.int(),
  balance: AmountStringSchema.exactOptional(),
  baseValue: z.number().exactOptional(),
  secondaryValue: z.number().exactOptional(),
  ids: z.array(AmountStringSchema).exactOptional(),
  multiTokenValues: z.array(MultiTokenValueSchema).exactOptional(),
  totalReceived: AmountStringSchema.exactOptional(),
  totalSent: AmountStringSchema.exactOptional(),
  protocols: z
    .array(z.string())
    .meta({ description: 'Indexed protocol identifiers such as erc4626.' })
    .exactOptional(),
})

export type TokenSchema = z.infer<typeof TokenSchema>

export const StakingPoolSchema = z.object({
  contract: z.string(),
  name: z.string(),
  pendingBalance: AmountStringSchema.exactOptional(),
  pendingDepositedBalance: AmountStringSchema.exactOptional(),
  depositedBalance: AmountStringSchema.exactOptional(),
  withdrawTotalAmount: AmountStringSchema.exactOptional(),
  claimableAmount: AmountStringSchema.exactOptional(),
  restakedReward: AmountStringSchema.exactOptional(),
  autocompoundBalance: AmountStringSchema.exactOptional(),
})

export type StakingPoolSchema = z.infer<typeof StakingPoolSchema>

export const AddressSchema = z.object({
  page: z.int().exactOptional(),
  totalPages: z.int().exactOptional(),
  itemsOnPage: z.int().exactOptional(),
  address: z.string(),
  balance: AmountStringSchema.exactOptional(),
  totalReceived: AmountStringSchema.exactOptional(),
  totalSent: AmountStringSchema.exactOptional(),
  unconfirmedBalance: AmountStringSchema.exactOptional(),
  unconfirmedTxs: z.int(),
  unconfirmedSending: AmountStringSchema.exactOptional(),
  unconfirmedReceiving: AmountStringSchema.exactOptional(),
  immatureBalance: AmountStringSchema.exactOptional(),
  txs: z.int(),
  addrTxCount: z.int().exactOptional(),
  nonTokenTxs: z.int().exactOptional(),
  internalTxs: z.int().exactOptional(),
  transactions: z.array(TxSchema).exactOptional(),
  txids: z.array(z.string()).exactOptional(),
  nonce: z.string().exactOptional(),
  confirmedNonce: z.string().exactOptional(),
  usedTokens: z.int().exactOptional(),
  tokens: z.array(TokenSchema).exactOptional(),
  secondaryValue: z.number().exactOptional(),
  tokensBaseValue: z.number().exactOptional(),
  tokensSecondaryValue: z.number().exactOptional(),
  totalBaseValue: z.number().exactOptional(),
  totalSecondaryValue: z.number().exactOptional(),
  contractInfo: ContractInfoResultSchema.exactOptional(),
  erc20Contract: ContractInfoResultSchema.meta({ deprecated: true }).exactOptional(),
  addressAliases: AddressAliasesSchema.exactOptional(),
  stakingPools: z.array(StakingPoolSchema).exactOptional(),
  chainExtraData: AccountChainExtraDataSchema.exactOptional(),
})

export type AddressSchema = z.infer<typeof AddressSchema>

export const UtxoSchema = z.object({
  txid: z.string(),
  vout: z.int().min(0),
  value: AmountStringSchema.exactOptional(),
  height: z.int().exactOptional(),
  confirmations: z.int().min(0),
  address: z.string().exactOptional(),
  path: z.string().exactOptional(),
  lockTime: z.int().exactOptional(),
  coinbase: z.boolean().exactOptional(),
})

export type UtxoSchema = z.infer<typeof UtxoSchema>

export const BalanceHistorySchema = z.object({
  time: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  txs: z.int(),
  received: AmountStringSchema.exactOptional(),
  sent: AmountStringSchema.exactOptional(),
  sentToSelf: AmountStringSchema.exactOptional(),
  rates: z.record(z.string(), z.number()).exactOptional(),
  txid: z.string().exactOptional(),
})

export type BalanceHistorySchema = z.infer<typeof BalanceHistorySchema>

export const BlockSchema = z.object({
  page: z.int().exactOptional(),
  totalPages: z.int().exactOptional(),
  itemsOnPage: z.int().exactOptional(),
  hash: z.string(),
  previousBlockHash: z.string().exactOptional(),
  nextBlockHash: z.string().exactOptional(),
  height: z.int(),
  confirmations: z.int().min(0),
  size: z.int().exactOptional(),
  time: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  version: z.xor([z.string(), z.int()]).exactOptional(),
  merkleRoot: z.string().exactOptional(),
  nonce: z.string().exactOptional(),
  bits: z.string().exactOptional(),
  difficulty: z.string().exactOptional(),
  tx: z
    .array(z.string())
    .meta({ description: 'Transaction ids when full transactions are not returned.' })
    .exactOptional(),
  txCount: z.int(),
  txs: z
    .array(TxSchema)
    .meta({ description: 'Full transaction details for this page.' })
    .exactOptional(),
  addressAliases: AddressAliasesSchema.exactOptional(),
})

export type BlockSchema = z.infer<typeof BlockSchema>

export const BlockRawSchema = z.object({ hex: z.string() })

export type BlockRawSchema = z.infer<typeof BlockRawSchema>

export const BlockFiltersSchema = z.object({
  P: z.int(),
  M: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  zeroedKey: z.boolean(),
  blockFilters: z.record(z.string(), z.object({ blockHash: z.string(), filter: z.string() })),
})

export type BlockFiltersSchema = z.infer<typeof BlockFiltersSchema>

export const BackendInfoSchema = z.object({
  error: z.string().exactOptional(),
  chain: z.string().exactOptional(),
  blocks: z.int().exactOptional(),
  headers: z.int().exactOptional(),
  bestBlockHash: z.string().exactOptional(),
  difficulty: z.string().exactOptional(),
  sizeOnDisk: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  version: z.string().exactOptional(),
  subversion: z.string().exactOptional(),
  protocolVersion: z.string().exactOptional(),
  timeOffset: z.int().exactOptional(),
  warnings: z.string().exactOptional(),
  consensus_version: z.string().exactOptional(),
  consensus: z.any().meta({ description: 'Chain-specific consensus data.' }).exactOptional(),
})

export type BackendInfoSchema = z.infer<typeof BackendInfoSchema>

export const InternalStateColumnSchema = z.object({
  name: z.string().exactOptional(),
  version: z.int().exactOptional(),
  rows: z.int().exactOptional(),
  keyBytes: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  valueBytes: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  updated: z.string().exactOptional(),
})

export type InternalStateColumnSchema = z.infer<typeof InternalStateColumnSchema>

export const BlockbookInfoSchema = z.object({
  coin: z.string(),
  network: z.string(),
  host: z.string(),
  version: z.string(),
  gitCommit: z.string(),
  buildTime: z.string(),
  syncMode: z.boolean(),
  initialSync: z.boolean(),
  inSync: z.boolean(),
  bestHeight: z.int(),
  lastBlockTime: z.string().exactOptional(),
  inSyncMempool: z.boolean().exactOptional(),
  lastMempoolTime: z.string().exactOptional(),
  mempoolSize: z.int().exactOptional(),
  decimals: z.int(),
  dbSize: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  hasFiatRates: z.boolean().exactOptional(),
  hasTokenFiatRates: z.boolean().exactOptional(),
  currentFiatRatesTime: z.string().exactOptional(),
  historicalFiatRatesTime: z.string().exactOptional(),
  historicalTokenFiatRatesTime: z.string().exactOptional(),
  supportedStakingPools: z.array(z.string()).exactOptional(),
  dbSizeFromColumns: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  dbColumns: z.array(InternalStateColumnSchema).exactOptional(),
  about: z.string(),
})

export type BlockbookInfoSchema = z.infer<typeof BlockbookInfoSchema>

export const SystemInfoSchema = z.object({
  blockbook: BlockbookInfoSchema.exactOptional(),
  backend: BackendInfoSchema.exactOptional(),
})

export type SystemInfoSchema = z.infer<typeof SystemInfoSchema>

export const FiatTickerSchema = z.object({
  ts: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  rates: z.record(z.string(), z.number()),
  error: z.string().exactOptional(),
})

export type FiatTickerSchema = z.infer<typeof FiatTickerSchema>

export const AvailableVsCurrenciesSchema = z.object({
  ts: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  available_currencies: z.array(z.string()),
  error: z.string().exactOptional(),
})

export type AvailableVsCurrenciesSchema = z.infer<typeof AvailableVsCurrenciesSchema>

export const WsPrivatePendingSchema = z
  .object({
    nonces: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .exactOptional(),
    txids: z.array(z.string()).exactOptional(),
  })
  .meta({
    description:
      'Ethereum-like only: the private (alternative send-tx / relay) transactions the wallet knows are in flight for the queried address. Only nonces drive behavior; txids are reserved for future use. See docs/evm-send.md.',
  })

export type WsPrivatePendingSchema = z.infer<typeof WsPrivatePendingSchema>

export const WsAccountInfoReqSchema = z.object({
  descriptor: z.string(),
  details: z.enum(['basic', 'tokens', 'tokenBalances', 'txids', 'txslight', 'txs']).exactOptional(),
  tokens: z.enum(['derived', 'used', 'nonzero']).exactOptional(),
  protocols: z.array(z.string()).exactOptional(),
  pageSize: z.int().exactOptional(),
  page: z.int().exactOptional(),
  from: z.int().exactOptional(),
  to: z.int().exactOptional(),
  contractFilter: z.string().exactOptional(),
  secondaryCurrency: z.string().exactOptional(),
  gap: z.int().exactOptional(),
  confirmedNonce: z.boolean().exactOptional(),
  privatePending: WsPrivatePendingSchema.exactOptional(),
})

export type WsAccountInfoReqSchema = z.infer<typeof WsAccountInfoReqSchema>

export const WsContractInfoReqSchema = z.object({
  contract: z.string(),
  currency: z.string().exactOptional(),
  protocols: z.array(z.string()).exactOptional(),
})

export type WsContractInfoReqSchema = z.infer<typeof WsContractInfoReqSchema>

export const WsBlockHashReqSchema = z.object({ height: z.int().min(0) })

export type WsBlockHashReqSchema = z.infer<typeof WsBlockHashReqSchema>

export const WsBlockReqSchema = z.object({
  id: z.string(),
  pageSize: z.int().max(10000).exactOptional(),
  page: z.int().exactOptional(),
})

export type WsBlockReqSchema = z.infer<typeof WsBlockReqSchema>

export const WsAccountUtxoReqSchema = z.object({ descriptor: z.string() })

export type WsAccountUtxoReqSchema = z.infer<typeof WsAccountUtxoReqSchema>

export const WsBalanceHistoryReqSchema = z.object({
  descriptor: z.string(),
  from: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  to: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  currencies: z.array(z.string()).exactOptional(),
  gap: z.int().exactOptional(),
  groupBy: z.int().exactOptional(),
})

export type WsBalanceHistoryReqSchema = z.infer<typeof WsBalanceHistoryReqSchema>

export const WsTransactionReqSchema = z.object({ txid: z.string() })

export type WsTransactionReqSchema = z.infer<typeof WsTransactionReqSchema>

export const WsTransactionSpecificReqSchema = z.object({ txid: z.string() })

export type WsTransactionSpecificReqSchema = z.infer<typeof WsTransactionSpecificReqSchema>

export const WsEstimateFeeReqSchema = z.object({
  blocks: z.array(z.int()).exactOptional(),
  specific: z
    .looseObject({
      conservative: z.boolean().exactOptional(),
      txsize: z.int().exactOptional(),
      from: z.string().exactOptional(),
      to: z.string().exactOptional(),
      data: z.string().exactOptional(),
      value: z.string().exactOptional(),
      privatePending: WsPrivatePendingSchema.exactOptional(),
    })
    .exactOptional(),
})

export type WsEstimateFeeReqSchema = z.infer<typeof WsEstimateFeeReqSchema>

export const WsSendTransactionReqSchema = z.object({
  hex: z.string().exactOptional(),
  disableAlternativeRpc: z.boolean().default(false).exactOptional(),
})

export type WsSendTransactionReqSchema = z.infer<typeof WsSendTransactionReqSchema>

export const WsMempoolFiltersReqSchema = z.object({
  scriptType: z.string(),
  fromTimestamp: z.int(),
  M: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type WsMempoolFiltersReqSchema = z.infer<typeof WsMempoolFiltersReqSchema>

export const WsBlockFilterReqSchema = z.object({
  scriptType: z.string(),
  blockHash: z.string(),
  M: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type WsBlockFilterReqSchema = z.infer<typeof WsBlockFilterReqSchema>

export const WsBlockFiltersBatchReqSchema = z.object({
  scriptType: z.string(),
  bestKnownBlockHash: z.string(),
  pageSize: z.int().exactOptional(),
  M: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type WsBlockFiltersBatchReqSchema = z.infer<typeof WsBlockFiltersBatchReqSchema>

export const WsRpcCallReqSchema = z.object({
  from: z.string().exactOptional(),
  to: z.string(),
  data: z.string(),
})

export type WsRpcCallReqSchema = z.infer<typeof WsRpcCallReqSchema>

export const WsSubscribeAddressesReqSchema = z.object({
  addresses: z.array(z.string()),
  newBlockTxs: z.boolean().exactOptional(),
})

export type WsSubscribeAddressesReqSchema = z.infer<typeof WsSubscribeAddressesReqSchema>

export const WsSubscribeFiatRatesReqSchema = z.object({
  currency: z.string().exactOptional(),
  tokens: z.array(z.string()).exactOptional(),
})

export type WsSubscribeFiatRatesReqSchema = z.infer<typeof WsSubscribeFiatRatesReqSchema>

export const WsCurrentFiatRatesReqSchema = z.object({
  currencies: z.array(z.string()).exactOptional(),
  token: z.string().exactOptional(),
})

export type WsCurrentFiatRatesReqSchema = z.infer<typeof WsCurrentFiatRatesReqSchema>

export const WsFiatRatesForTimestampsReqSchema = z.object({
  timestamps: z.array(
    z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
  ),
  currencies: z.array(z.string()).exactOptional(),
  token: z.string().exactOptional(),
})

export type WsFiatRatesForTimestampsReqSchema = z.infer<typeof WsFiatRatesForTimestampsReqSchema>

export const WsFiatRatesTickersListReqSchema = z.object({
  timestamp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  token: z.string().exactOptional(),
})

export type WsFiatRatesTickersListReqSchema = z.infer<typeof WsFiatRatesTickersListReqSchema>

export const WsRequestSchema = z.object({
  id: z.string().meta({ description: 'Client-chosen request id echoed by the response.' }),
  method: z.enum([
    'getAccountInfo',
    'getContractInfo',
    'getInfo',
    'getBlockHash',
    'getBlock',
    'getAccountUtxo',
    'getBalanceHistory',
    'getTransaction',
    'getTransactionSpecific',
    'estimateFee',
    'longTermFeeRate',
    'sendTransaction',
    'getMempoolFilters',
    'getBlockFilter',
    'getBlockFiltersBatch',
    'rpcCall',
    'subscribeNewBlock',
    'unsubscribeNewBlock',
    'subscribeNewTransaction',
    'unsubscribeNewTransaction',
    'subscribeAddresses',
    'unsubscribeAddresses',
    'subscribeFiatRates',
    'unsubscribeFiatRates',
    'ping',
    'getCurrentFiatRates',
    'getFiatRatesForTimestamps',
    'getFiatRatesTickersList',
  ]),
  params: z
    .xor([
      WsAccountInfoReqSchema,
      WsContractInfoReqSchema,
      WsBlockHashReqSchema,
      WsBlockReqSchema,
      WsAccountUtxoReqSchema,
      WsBalanceHistoryReqSchema,
      WsTransactionReqSchema,
      WsTransactionSpecificReqSchema,
      WsEstimateFeeReqSchema,
      WsSendTransactionReqSchema,
      WsMempoolFiltersReqSchema,
      WsBlockFilterReqSchema,
      WsBlockFiltersBatchReqSchema,
      WsRpcCallReqSchema,
      WsSubscribeAddressesReqSchema,
      WsSubscribeFiatRatesReqSchema,
      WsCurrentFiatRatesReqSchema,
      WsFiatRatesForTimestampsReqSchema,
      WsFiatRatesTickersListReqSchema,
      z
        .object({})
        .meta({
          description:
            'Empty parameter object for methods such as getInfo, ping, and unsubscribe methods.',
        }),
    ])
    .meta({ description: 'Method-specific request parameters.' })
    .exactOptional(),
})

export type WsRequestSchema = z.infer<typeof WsRequestSchema>

export const WsBackendInfoSchema = z.object({
  version: z.string().exactOptional(),
  subversion: z.string().exactOptional(),
  consensus_version: z.string().exactOptional(),
  consensus: z.any().meta({ description: 'Chain-specific consensus data.' }).exactOptional(),
})

export type WsBackendInfoSchema = z.infer<typeof WsBackendInfoSchema>

export const WsInfoResSchema = z.object({
  name: z.string(),
  shortcut: z.string(),
  network: z.string(),
  decimals: z.int(),
  version: z.string(),
  bestHeight: z.int(),
  bestHash: z.string(),
  block0Hash: z.string(),
  testnet: z.boolean(),
  backend: WsBackendInfoSchema,
})

export type WsInfoResSchema = z.infer<typeof WsInfoResSchema>

export const WsBlockHashResSchema = z.object({ hash: z.string() })

export type WsBlockHashResSchema = z.infer<typeof WsBlockHashResSchema>

export const Eip1559FeeSchema = z.object({
  maxFeePerGas: AmountStringSchema.exactOptional(),
  maxPriorityFeePerGas: AmountStringSchema.exactOptional(),
  minWaitTimeEstimate: z.number().exactOptional(),
  maxWaitTimeEstimate: z.number().exactOptional(),
})

export type Eip1559FeeSchema = z.infer<typeof Eip1559FeeSchema>

export const Eip1559FeesSchema = z.object({
  baseFeePerGas: AmountStringSchema.exactOptional(),
  low: Eip1559FeeSchema.exactOptional(),
  medium: Eip1559FeeSchema.exactOptional(),
  high: Eip1559FeeSchema.exactOptional(),
  instant: Eip1559FeeSchema.exactOptional(),
  networkCongestion: z.number().exactOptional(),
  latestPriorityFeeRange: z.array(AmountStringSchema).exactOptional(),
  historicalPriorityFeeRange: z.array(AmountStringSchema).exactOptional(),
  historicalBaseFeeRange: z.array(AmountStringSchema).exactOptional(),
  priorityFeeTrend: z.enum(['up', 'down']).exactOptional(),
  baseFeeTrend: z.enum(['up', 'down']).exactOptional(),
})

export type Eip1559FeesSchema = z.infer<typeof Eip1559FeesSchema>

export const WsEstimateFeeResSchema = z.object({
  feePerTx: AmountStringSchema.exactOptional(),
  feePerUnit: AmountStringSchema.exactOptional(),
  feeLimit: AmountStringSchema.exactOptional(),
  eip1559: Eip1559FeesSchema.exactOptional(),
})

export type WsEstimateFeeResSchema = z.infer<typeof WsEstimateFeeResSchema>

export const FiatTickersSchema = z.object({ tickers: z.array(FiatTickerSchema) })

export type FiatTickersSchema = z.infer<typeof FiatTickersSchema>

export const WsRpcCallResSchema = z.object({ data: z.string() })

export type WsRpcCallResSchema = z.infer<typeof WsRpcCallResSchema>

export const MempoolTxidFilterEntriesSchema = z.object({
  entries: z.record(z.string(), z.string()).exactOptional(),
  usedZeroedKey: z.boolean().exactOptional(),
})

export type MempoolTxidFilterEntriesSchema = z.infer<typeof MempoolTxidFilterEntriesSchema>

export const WsErrorDataSchema = z.object({ error: z.object({ message: z.string() }) })

export type WsErrorDataSchema = z.infer<typeof WsErrorDataSchema>

export const WsResponseSchema = z.object({
  id: z.string(),
  data: z
    .xor([
      WsInfoResSchema,
      WsBlockHashResSchema,
      BlockSchema,
      AddressSchema,
      z.array(UtxoSchema),
      TxSchema,
      WsEstimateFeeResSchema,
      ResultStringResponseSchema,
      FiatTickerSchema,
      FiatTickersSchema,
      AvailableVsCurrenciesSchema,
      WsRpcCallResSchema,
      MempoolTxidFilterEntriesSchema,
      WsErrorDataSchema,
      z.object({}),
    ])
    .meta({ description: 'Method-specific result, or WsErrorData on failure.' }),
})

export type WsResponseSchema = z.infer<typeof WsResponseSchema>

export const EthereumGasDataSchema = z
  .object({
    baseFeePerGas: AmountStringSchema.exactOptional(),
    blockGasUsed: AmountStringSchema.exactOptional(),
    blockGasLimit: AmountStringSchema.exactOptional(),
  })
  .meta({
    description:
      "EVM block-level gas figures pushed with subscribeNewBlock notifications, used by the frontend to deterministically project the next block's EIP-1559 base fee. Decimal strings, omitted for pre-London blocks.\n",
  })

export type EthereumGasDataSchema = z.infer<typeof EthereumGasDataSchema>

export const WsNewBlockSchema = z
  .object({
    height: z.number(),
    hash: z.string(),
    evmData: z
      .xor([EthereumGasDataSchema, z.null()])
      .meta({
        description: 'EVM gas data for the EIP-1559 base-fee projection; null on non-EVM chains.',
      }),
  })
  .meta({ description: 'Pushed to subscribeNewBlock subscribers when a new block is connected.' })

export type WsNewBlockSchema = z.infer<typeof WsNewBlockSchema>
