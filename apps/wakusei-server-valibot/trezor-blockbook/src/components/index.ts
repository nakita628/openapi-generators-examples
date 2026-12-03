import * as v from 'valibot'

export const LegacyObjectSchema = v.pipe(
  v.any(),
  v.description('Legacy Bitcore Insight-compatible payload. Use API V2 for stable typed schemas.'),
)

export type LegacyObjectSchema = v.InferOutput<typeof LegacyObjectSchema>

export const ErrorResponseSchema = v.object({
  error: v.pipe(v.string(), v.description('Human-readable error message.')),
})

export type ErrorResponseSchema = v.InferOutput<typeof ErrorResponseSchema>

export const AmountStringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^-?[0-9]+$/)),
  v.description('Integer amount in the lowest chain denomination, encoded as a string.'),
  v.metadata({ examples: ['100000000', '17177839694340'] }),
)

export type AmountStringSchema = v.InferOutput<typeof AmountStringSchema>

export const TokenStandardSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('Token standard name. Empty string means no token standard is known.'),
)

export type TokenStandardSchema = v.InferOutput<typeof TokenStandardSchema>

export const BlockHashResponseSchema = v.object({ blockHash: v.string() })

export type BlockHashResponseSchema = v.InferOutput<typeof BlockHashResponseSchema>

export const ResultStringResponseSchema = v.object({
  result: v.pipe(
    v.string(),
    v.description('Result string, usually a decimal amount in chain base currency.'),
  ),
})

export type ResultStringResponseSchema = v.InferOutput<typeof ResultStringResponseSchema>

export const SendTransactionResponseSchema = v.object({
  result: v.pipe(v.string(), v.description('Broadcast transaction id/hash.')),
})

export type SendTransactionResponseSchema = v.InferOutput<typeof SendTransactionResponseSchema>

export const AddressAliasSchema = v.partial(v.object({ Type: v.string(), Alias: v.string() }))

export type AddressAliasSchema = v.InferOutput<typeof AddressAliasSchema>

export const AddressAliasesSchema = v.record(v.string(), AddressAliasSchema)

export type AddressAliasesSchema = v.InferOutput<typeof AddressAliasesSchema>

export const MultiTokenValueSchema = v.partial(
  v.object({ id: AmountStringSchema, value: AmountStringSchema }),
)

export type MultiTokenValueSchema = v.InferOutput<typeof MultiTokenValueSchema>

export const TokenTransferSchema = v.object({
  type: v.pipe(TokenStandardSchema, v.metadata({ deprecated: true })),
  standard: TokenStandardSchema,
  from: v.string(),
  to: v.string(),
  contract: v.string(),
  name: v.optional(v.string()),
  symbol: v.optional(v.string()),
  decimals: v.pipe(v.number(), v.integer()),
  value: v.optional(AmountStringSchema),
  multiTokenValues: v.optional(v.array(MultiTokenValueSchema)),
})

export type TokenTransferSchema = v.InferOutput<typeof TokenTransferSchema>

export const VinSchema = v.object({
  txid: v.optional(v.string()),
  vout: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
  sequence: v.optional(v.pipe(v.number(), v.integer())),
  n: v.pipe(v.number(), v.integer(), v.minValue(0)),
  addresses: v.optional(v.array(v.string())),
  isAddress: v.boolean(),
  isOwn: v.optional(v.boolean()),
  value: v.optional(AmountStringSchema),
  hex: v.optional(v.string()),
  asm: v.optional(v.string()),
  coinbase: v.optional(v.string()),
})

export type VinSchema = v.InferOutput<typeof VinSchema>

export const VoutSchema = v.object({
  value: v.optional(AmountStringSchema),
  n: v.pipe(v.number(), v.integer(), v.minValue(0)),
  spent: v.optional(v.boolean()),
  spentTxId: v.optional(v.string()),
  spentIndex: v.optional(v.pipe(v.number(), v.integer())),
  spentHeight: v.optional(v.pipe(v.number(), v.integer())),
  hex: v.optional(v.string()),
  asm: v.optional(v.string()),
  addresses: v.union([v.array(v.string()), v.null()]),
  isAddress: v.boolean(),
  isOwn: v.optional(v.boolean()),
  type: v.optional(v.string()),
})

export type VoutSchema = v.InferOutput<typeof VoutSchema>

export const EthereumInternalTransferSchema = v.object({
  type: v.pipe(v.number(), v.integer()),
  from: v.string(),
  to: v.string(),
  value: v.optional(AmountStringSchema),
})

export type EthereumInternalTransferSchema = v.InferOutput<typeof EthereumInternalTransferSchema>

export const EthereumParsedInputParamSchema = v.object({
  type: v.string(),
  values: v.optional(v.array(v.string())),
})

export type EthereumParsedInputParamSchema = v.InferOutput<typeof EthereumParsedInputParamSchema>

export const EthereumParsedInputDataSchema = v.object({
  methodId: v.pipe(v.string(), v.description('First 4 bytes of the input data.')),
  name: v.pipe(v.string(), v.description('Parsed function name when recognized.')),
  function: v.optional(
    v.pipe(v.string(), v.description('Full function signature when recognized.')),
  ),
  params: v.optional(v.array(EthereumParsedInputParamSchema)),
  parsedDataTruncated: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'True when input data exceeded the parse-size budget and parameters were not decoded.',
      ),
    ),
  ),
})

export type EthereumParsedInputDataSchema = v.InferOutput<typeof EthereumParsedInputDataSchema>

export const EthereumSpecificSchema = v.object({
  type: v.optional(v.pipe(v.number(), v.integer())),
  createdContract: v.optional(v.string()),
  status: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('1 success, 0 failed, -1 pending.'),
  ),
  error: v.optional(v.string()),
  nonce: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  gasLimit: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  gasUsed: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  gasPrice: v.optional(AmountStringSchema),
  effectiveGasPrice: v.optional(AmountStringSchema),
  maxPriorityFeePerGas: v.optional(AmountStringSchema),
  maxFeePerGas: v.optional(AmountStringSchema),
  baseFeePerGas: v.optional(AmountStringSchema),
  l1Fee: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  l1FeeScalar: v.optional(v.string()),
  l1GasPrice: v.optional(AmountStringSchema),
  l1GasUsed: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  data: v.optional(v.string()),
  parsedData: v.optional(EthereumParsedInputDataSchema),
  internalTransfers: v.optional(v.array(EthereumInternalTransferSchema)),
})

export type EthereumSpecificSchema = v.InferOutput<typeof EthereumSpecificSchema>

export const TxChainExtraDataSchema = v.object({
  payloadType: v.pipe(
    v.string(),
    v.description('Discriminator for normalized chain-specific payloads, for example tron.'),
  ),
  payload: v.optional(v.any()),
})

export type TxChainExtraDataSchema = v.InferOutput<typeof TxChainExtraDataSchema>

export const AccountChainExtraDataSchema = v.object({
  payloadType: v.string(),
  payload: v.optional(v.any()),
})

export type AccountChainExtraDataSchema = v.InferOutput<typeof AccountChainExtraDataSchema>

export const TxSchema = v.object({
  txid: v.string(),
  version: v.optional(v.pipe(v.number(), v.integer())),
  lockTime: v.optional(v.pipe(v.number(), v.integer())),
  vin: v.array(VinSchema),
  vout: v.array(VoutSchema),
  blockHash: v.optional(v.string()),
  blockHeight: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('-1 for unconfirmed transactions.'),
  ),
  confirmations: v.pipe(v.number(), v.integer(), v.minValue(0)),
  confirmationETABlocks: v.optional(v.pipe(v.number(), v.integer())),
  confirmationETASeconds: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  blockTime: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  size: v.optional(v.pipe(v.number(), v.integer())),
  vsize: v.optional(v.pipe(v.number(), v.integer())),
  value: v.optional(AmountStringSchema),
  valueIn: v.optional(AmountStringSchema),
  fees: v.optional(AmountStringSchema),
  hex: v.optional(v.string()),
  rbf: v.optional(v.boolean()),
  coinSpecificData: v.optional(
    v.pipe(v.any(), v.description('Raw blockchain-specific transaction data.')),
  ),
  chainExtraData: v.optional(TxChainExtraDataSchema),
  tokenTransfers: v.optional(v.array(TokenTransferSchema)),
  ethereumSpecific: v.optional(EthereumSpecificSchema),
  addressAliases: v.optional(AddressAliasesSchema),
})

export type TxSchema = v.InferOutput<typeof TxSchema>

export const FeeStatsSchema = v.object({
  txCount: v.pipe(v.number(), v.integer()),
  totalFeesSat: v.optional(AmountStringSchema),
  averageFeePerKb: v.number(),
  decilesFeePerKb: v.array(v.number()),
})

export type FeeStatsSchema = v.InferOutput<typeof FeeStatsSchema>

export const Erc4626TokenMetadataSchema = v.object({
  contract: v.string(),
  name: v.optional(v.string()),
  symbol: v.optional(v.string()),
  decimals: v.pipe(v.number(), v.integer()),
})

export type Erc4626TokenMetadataSchema = v.InferOutput<typeof Erc4626TokenMetadataSchema>

export const Erc4626TokenSchema = v.partial(
  v.object({
    asset: Erc4626TokenMetadataSchema,
    share: Erc4626TokenMetadataSchema,
    totalAssets: AmountStringSchema,
    convertToAssets1Share: AmountStringSchema,
    convertToShares1Asset: AmountStringSchema,
    previewDeposit1Asset: AmountStringSchema,
    previewRedeem1Share: AmountStringSchema,
    error: v.string(),
  }),
)

export type Erc4626TokenSchema = v.InferOutput<typeof Erc4626TokenSchema>

export const ContractInfoProtocolsSchema = v.partial(v.object({ erc4626: Erc4626TokenSchema }))

export type ContractInfoProtocolsSchema = v.InferOutput<typeof ContractInfoProtocolsSchema>

export const ContractInfoRatesSchema = v.partial(
  v.object({ baseRate: v.number(), currency: v.string(), secondaryRate: v.number() }),
)

export type ContractInfoRatesSchema = v.InferOutput<typeof ContractInfoRatesSchema>

export const ContractInfoResultSchema = v.object({
  type: v.pipe(TokenStandardSchema, v.metadata({ deprecated: true })),
  standard: TokenStandardSchema,
  contract: v.string(),
  name: v.string(),
  symbol: v.string(),
  decimals: v.pipe(v.number(), v.integer()),
  createdInBlock: v.optional(v.pipe(v.number(), v.integer())),
  destructedInBlock: v.optional(v.pipe(v.number(), v.integer())),
  rates: v.optional(ContractInfoRatesSchema),
  protocols: v.optional(ContractInfoProtocolsSchema),
  blockHeight: v.pipe(v.number(), v.integer()),
})

export type ContractInfoResultSchema = v.InferOutput<typeof ContractInfoResultSchema>

export const TokenSchema = v.object({
  type: v.pipe(TokenStandardSchema, v.metadata({ deprecated: true })),
  standard: TokenStandardSchema,
  name: v.string(),
  path: v.optional(v.string()),
  contract: v.optional(v.string()),
  transfers: v.pipe(v.number(), v.integer()),
  symbol: v.optional(v.string()),
  decimals: v.pipe(v.number(), v.integer()),
  balance: v.optional(AmountStringSchema),
  baseValue: v.optional(v.number()),
  secondaryValue: v.optional(v.number()),
  ids: v.optional(v.array(AmountStringSchema)),
  multiTokenValues: v.optional(v.array(MultiTokenValueSchema)),
  totalReceived: v.optional(AmountStringSchema),
  totalSent: v.optional(AmountStringSchema),
  protocols: v.optional(
    v.pipe(v.array(v.string()), v.description('Indexed protocol identifiers such as erc4626.')),
  ),
})

export type TokenSchema = v.InferOutput<typeof TokenSchema>

export const StakingPoolSchema = v.object({
  contract: v.string(),
  name: v.string(),
  pendingBalance: v.optional(AmountStringSchema),
  pendingDepositedBalance: v.optional(AmountStringSchema),
  depositedBalance: v.optional(AmountStringSchema),
  withdrawTotalAmount: v.optional(AmountStringSchema),
  claimableAmount: v.optional(AmountStringSchema),
  restakedReward: v.optional(AmountStringSchema),
  autocompoundBalance: v.optional(AmountStringSchema),
})

export type StakingPoolSchema = v.InferOutput<typeof StakingPoolSchema>

export const AddressSchema = v.object({
  page: v.optional(v.pipe(v.number(), v.integer())),
  totalPages: v.optional(v.pipe(v.number(), v.integer())),
  itemsOnPage: v.optional(v.pipe(v.number(), v.integer())),
  address: v.string(),
  balance: v.optional(AmountStringSchema),
  totalReceived: v.optional(AmountStringSchema),
  totalSent: v.optional(AmountStringSchema),
  unconfirmedBalance: v.optional(AmountStringSchema),
  unconfirmedTxs: v.pipe(v.number(), v.integer()),
  unconfirmedSending: v.optional(AmountStringSchema),
  unconfirmedReceiving: v.optional(AmountStringSchema),
  immatureBalance: v.optional(AmountStringSchema),
  txs: v.pipe(v.number(), v.integer()),
  addrTxCount: v.optional(v.pipe(v.number(), v.integer())),
  nonTokenTxs: v.optional(v.pipe(v.number(), v.integer())),
  internalTxs: v.optional(v.pipe(v.number(), v.integer())),
  transactions: v.optional(v.array(TxSchema)),
  txids: v.optional(v.array(v.string())),
  nonce: v.optional(v.string()),
  confirmedNonce: v.optional(v.string()),
  usedTokens: v.optional(v.pipe(v.number(), v.integer())),
  tokens: v.optional(v.array(TokenSchema)),
  secondaryValue: v.optional(v.number()),
  tokensBaseValue: v.optional(v.number()),
  tokensSecondaryValue: v.optional(v.number()),
  totalBaseValue: v.optional(v.number()),
  totalSecondaryValue: v.optional(v.number()),
  contractInfo: v.optional(ContractInfoResultSchema),
  erc20Contract: v.optional(v.pipe(ContractInfoResultSchema, v.metadata({ deprecated: true }))),
  addressAliases: v.optional(AddressAliasesSchema),
  stakingPools: v.optional(v.array(StakingPoolSchema)),
  chainExtraData: v.optional(AccountChainExtraDataSchema),
})

export type AddressSchema = v.InferOutput<typeof AddressSchema>

export const UtxoSchema = v.object({
  txid: v.string(),
  vout: v.pipe(v.number(), v.integer(), v.minValue(0)),
  value: v.optional(AmountStringSchema),
  height: v.optional(v.pipe(v.number(), v.integer())),
  confirmations: v.pipe(v.number(), v.integer(), v.minValue(0)),
  address: v.optional(v.string()),
  path: v.optional(v.string()),
  lockTime: v.optional(v.pipe(v.number(), v.integer())),
  coinbase: v.optional(v.boolean()),
})

export type UtxoSchema = v.InferOutput<typeof UtxoSchema>

export const BalanceHistorySchema = v.object({
  time: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  txs: v.pipe(v.number(), v.integer()),
  received: v.optional(AmountStringSchema),
  sent: v.optional(AmountStringSchema),
  sentToSelf: v.optional(AmountStringSchema),
  rates: v.optional(v.record(v.string(), v.number())),
  txid: v.optional(v.string()),
})

export type BalanceHistorySchema = v.InferOutput<typeof BalanceHistorySchema>

export const BlockSchema = v.object({
  page: v.optional(v.pipe(v.number(), v.integer())),
  totalPages: v.optional(v.pipe(v.number(), v.integer())),
  itemsOnPage: v.optional(v.pipe(v.number(), v.integer())),
  hash: v.string(),
  previousBlockHash: v.optional(v.string()),
  nextBlockHash: v.optional(v.string()),
  height: v.pipe(v.number(), v.integer()),
  confirmations: v.pipe(v.number(), v.integer(), v.minValue(0)),
  size: v.optional(v.pipe(v.number(), v.integer())),
  time: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  version: v.optional(v.union([v.string(), v.pipe(v.number(), v.integer())])),
  merkleRoot: v.optional(v.string()),
  nonce: v.optional(v.string()),
  bits: v.optional(v.string()),
  difficulty: v.optional(v.string()),
  tx: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('Transaction ids when full transactions are not returned.'),
    ),
  ),
  txCount: v.pipe(v.number(), v.integer()),
  txs: v.optional(
    v.pipe(v.array(TxSchema), v.description('Full transaction details for this page.')),
  ),
  addressAliases: v.optional(AddressAliasesSchema),
})

export type BlockSchema = v.InferOutput<typeof BlockSchema>

export const BlockRawSchema = v.object({ hex: v.string() })

export type BlockRawSchema = v.InferOutput<typeof BlockRawSchema>

export const BlockFiltersSchema = v.object({
  P: v.pipe(v.number(), v.integer()),
  M: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  zeroedKey: v.boolean(),
  blockFilters: v.record(v.string(), v.object({ blockHash: v.string(), filter: v.string() })),
})

export type BlockFiltersSchema = v.InferOutput<typeof BlockFiltersSchema>

export const BackendInfoSchema = v.partial(
  v.object({
    error: v.string(),
    chain: v.string(),
    blocks: v.pipe(v.number(), v.integer()),
    headers: v.pipe(v.number(), v.integer()),
    bestBlockHash: v.string(),
    difficulty: v.string(),
    sizeOnDisk: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    version: v.string(),
    subversion: v.string(),
    protocolVersion: v.string(),
    timeOffset: v.pipe(v.number(), v.integer()),
    warnings: v.string(),
    consensus_version: v.string(),
    consensus: v.pipe(v.any(), v.description('Chain-specific consensus data.')),
  }),
)

export type BackendInfoSchema = v.InferOutput<typeof BackendInfoSchema>

export const InternalStateColumnSchema = v.partial(
  v.object({
    name: v.string(),
    version: v.pipe(v.number(), v.integer()),
    rows: v.pipe(v.number(), v.integer()),
    keyBytes: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    valueBytes: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    updated: v.string(),
  }),
)

export type InternalStateColumnSchema = v.InferOutput<typeof InternalStateColumnSchema>

export const BlockbookInfoSchema = v.object({
  coin: v.string(),
  network: v.string(),
  host: v.string(),
  version: v.string(),
  gitCommit: v.string(),
  buildTime: v.string(),
  syncMode: v.boolean(),
  initialSync: v.boolean(),
  inSync: v.boolean(),
  bestHeight: v.pipe(v.number(), v.integer()),
  lastBlockTime: v.optional(v.string()),
  inSyncMempool: v.optional(v.boolean()),
  lastMempoolTime: v.optional(v.string()),
  mempoolSize: v.optional(v.pipe(v.number(), v.integer())),
  decimals: v.pipe(v.number(), v.integer()),
  dbSize: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  hasFiatRates: v.optional(v.boolean()),
  hasTokenFiatRates: v.optional(v.boolean()),
  currentFiatRatesTime: v.optional(v.string()),
  historicalFiatRatesTime: v.optional(v.string()),
  historicalTokenFiatRatesTime: v.optional(v.string()),
  supportedStakingPools: v.optional(v.array(v.string())),
  dbSizeFromColumns: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  dbColumns: v.optional(v.array(InternalStateColumnSchema)),
  about: v.string(),
})

export type BlockbookInfoSchema = v.InferOutput<typeof BlockbookInfoSchema>

export const SystemInfoSchema = v.partial(
  v.object({ blockbook: BlockbookInfoSchema, backend: BackendInfoSchema }),
)

export type SystemInfoSchema = v.InferOutput<typeof SystemInfoSchema>

export const FiatTickerSchema = v.object({
  ts: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  rates: v.record(v.string(), v.number()),
  error: v.optional(v.string()),
})

export type FiatTickerSchema = v.InferOutput<typeof FiatTickerSchema>

export const AvailableVsCurrenciesSchema = v.object({
  ts: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  available_currencies: v.array(v.string()),
  error: v.optional(v.string()),
})

export type AvailableVsCurrenciesSchema = v.InferOutput<typeof AvailableVsCurrenciesSchema>

export const WsPrivatePendingSchema = v.pipe(
  v.partial(
    v.object({
      nonces: v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      txids: v.array(v.string()),
    }),
  ),
  v.description(
    'Ethereum-like only: the private (alternative send-tx / relay) transactions the wallet knows are in flight for the queried address. Only nonces drive behavior; txids are reserved for future use. See docs/evm-send.md.',
  ),
)

export type WsPrivatePendingSchema = v.InferOutput<typeof WsPrivatePendingSchema>

export const WsAccountInfoReqSchema = v.object({
  descriptor: v.string(),
  details: v.optional(v.picklist(['basic', 'tokens', 'tokenBalances', 'txids', 'txslight', 'txs'])),
  tokens: v.optional(v.picklist(['derived', 'used', 'nonzero'])),
  protocols: v.optional(v.array(v.string())),
  pageSize: v.optional(v.pipe(v.number(), v.integer())),
  page: v.optional(v.pipe(v.number(), v.integer())),
  from: v.optional(v.pipe(v.number(), v.integer())),
  to: v.optional(v.pipe(v.number(), v.integer())),
  contractFilter: v.optional(v.string()),
  secondaryCurrency: v.optional(v.string()),
  gap: v.optional(v.pipe(v.number(), v.integer())),
  confirmedNonce: v.optional(v.boolean()),
  privatePending: v.optional(WsPrivatePendingSchema),
})

export type WsAccountInfoReqSchema = v.InferOutput<typeof WsAccountInfoReqSchema>

export const WsContractInfoReqSchema = v.object({
  contract: v.string(),
  currency: v.optional(v.string()),
  protocols: v.optional(v.array(v.string())),
})

export type WsContractInfoReqSchema = v.InferOutput<typeof WsContractInfoReqSchema>

export const WsBlockHashReqSchema = v.object({
  height: v.pipe(v.number(), v.integer(), v.minValue(0)),
})

export type WsBlockHashReqSchema = v.InferOutput<typeof WsBlockHashReqSchema>

export const WsBlockReqSchema = v.object({
  id: v.string(),
  pageSize: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(10000))),
  page: v.optional(v.pipe(v.number(), v.integer())),
})

export type WsBlockReqSchema = v.InferOutput<typeof WsBlockReqSchema>

export const WsAccountUtxoReqSchema = v.object({ descriptor: v.string() })

export type WsAccountUtxoReqSchema = v.InferOutput<typeof WsAccountUtxoReqSchema>

export const WsBalanceHistoryReqSchema = v.object({
  descriptor: v.string(),
  from: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  to: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  currencies: v.optional(v.array(v.string())),
  gap: v.optional(v.pipe(v.number(), v.integer())),
  groupBy: v.optional(v.pipe(v.number(), v.integer())),
})

export type WsBalanceHistoryReqSchema = v.InferOutput<typeof WsBalanceHistoryReqSchema>

export const WsTransactionReqSchema = v.object({ txid: v.string() })

export type WsTransactionReqSchema = v.InferOutput<typeof WsTransactionReqSchema>

export const WsTransactionSpecificReqSchema = v.object({ txid: v.string() })

export type WsTransactionSpecificReqSchema = v.InferOutput<typeof WsTransactionSpecificReqSchema>

export const WsEstimateFeeReqSchema = v.partial(
  v.object({
    blocks: v.array(v.pipe(v.number(), v.integer())),
    specific: v.partial(
      v.looseObject({
        conservative: v.boolean(),
        txsize: v.pipe(v.number(), v.integer()),
        from: v.string(),
        to: v.string(),
        data: v.string(),
        value: v.string(),
        privatePending: WsPrivatePendingSchema,
      }),
    ),
  }),
)

export type WsEstimateFeeReqSchema = v.InferOutput<typeof WsEstimateFeeReqSchema>

export const WsSendTransactionReqSchema = v.object({
  hex: v.optional(v.string()),
  disableAlternativeRpc: v.optional(v.boolean(), false),
})

export type WsSendTransactionReqSchema = v.InferOutput<typeof WsSendTransactionReqSchema>

export const WsMempoolFiltersReqSchema = v.object({
  scriptType: v.string(),
  fromTimestamp: v.pipe(v.number(), v.integer()),
  M: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
})

export type WsMempoolFiltersReqSchema = v.InferOutput<typeof WsMempoolFiltersReqSchema>

export const WsBlockFilterReqSchema = v.object({
  scriptType: v.string(),
  blockHash: v.string(),
  M: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
})

export type WsBlockFilterReqSchema = v.InferOutput<typeof WsBlockFilterReqSchema>

export const WsBlockFiltersBatchReqSchema = v.object({
  scriptType: v.string(),
  bestKnownBlockHash: v.string(),
  pageSize: v.optional(v.pipe(v.number(), v.integer())),
  M: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
})

export type WsBlockFiltersBatchReqSchema = v.InferOutput<typeof WsBlockFiltersBatchReqSchema>

export const WsRpcCallReqSchema = v.object({
  from: v.optional(v.string()),
  to: v.string(),
  data: v.string(),
})

export type WsRpcCallReqSchema = v.InferOutput<typeof WsRpcCallReqSchema>

export const WsSubscribeAddressesReqSchema = v.object({
  addresses: v.array(v.string()),
  newBlockTxs: v.optional(v.boolean()),
})

export type WsSubscribeAddressesReqSchema = v.InferOutput<typeof WsSubscribeAddressesReqSchema>

export const WsSubscribeFiatRatesReqSchema = v.partial(
  v.object({ currency: v.string(), tokens: v.array(v.string()) }),
)

export type WsSubscribeFiatRatesReqSchema = v.InferOutput<typeof WsSubscribeFiatRatesReqSchema>

export const WsCurrentFiatRatesReqSchema = v.partial(
  v.object({ currencies: v.array(v.string()), token: v.string() }),
)

export type WsCurrentFiatRatesReqSchema = v.InferOutput<typeof WsCurrentFiatRatesReqSchema>

export const WsFiatRatesForTimestampsReqSchema = v.object({
  timestamps: v.array(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  currencies: v.optional(v.array(v.string())),
  token: v.optional(v.string()),
})

export type WsFiatRatesForTimestampsReqSchema = v.InferOutput<
  typeof WsFiatRatesForTimestampsReqSchema
>

export const WsFiatRatesTickersListReqSchema = v.partial(
  v.object({
    timestamp: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    token: v.string(),
  }),
)

export type WsFiatRatesTickersListReqSchema = v.InferOutput<typeof WsFiatRatesTickersListReqSchema>

export const WsRequestSchema = v.object({
  id: v.pipe(v.string(), v.description('Client-chosen request id echoed by the response.')),
  method: v.picklist([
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
  params: v.optional(
    v.pipe(
      v.union([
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
        v.pipe(
          v.object({}),
          v.description(
            'Empty parameter object for methods such as getInfo, ping, and unsubscribe methods.',
          ),
        ),
      ]),
      v.description('Method-specific request parameters.'),
    ),
  ),
})

export type WsRequestSchema = v.InferOutput<typeof WsRequestSchema>

export const WsBackendInfoSchema = v.partial(
  v.object({
    version: v.string(),
    subversion: v.string(),
    consensus_version: v.string(),
    consensus: v.pipe(v.any(), v.description('Chain-specific consensus data.')),
  }),
)

export type WsBackendInfoSchema = v.InferOutput<typeof WsBackendInfoSchema>

export const WsInfoResSchema = v.object({
  name: v.string(),
  shortcut: v.string(),
  network: v.string(),
  decimals: v.pipe(v.number(), v.integer()),
  version: v.string(),
  bestHeight: v.pipe(v.number(), v.integer()),
  bestHash: v.string(),
  block0Hash: v.string(),
  testnet: v.boolean(),
  backend: WsBackendInfoSchema,
})

export type WsInfoResSchema = v.InferOutput<typeof WsInfoResSchema>

export const WsBlockHashResSchema = v.object({ hash: v.string() })

export type WsBlockHashResSchema = v.InferOutput<typeof WsBlockHashResSchema>

export const Eip1559FeeSchema = v.partial(
  v.object({
    maxFeePerGas: AmountStringSchema,
    maxPriorityFeePerGas: AmountStringSchema,
    minWaitTimeEstimate: v.number(),
    maxWaitTimeEstimate: v.number(),
  }),
)

export type Eip1559FeeSchema = v.InferOutput<typeof Eip1559FeeSchema>

export const Eip1559FeesSchema = v.partial(
  v.object({
    baseFeePerGas: AmountStringSchema,
    low: Eip1559FeeSchema,
    medium: Eip1559FeeSchema,
    high: Eip1559FeeSchema,
    instant: Eip1559FeeSchema,
    networkCongestion: v.number(),
    latestPriorityFeeRange: v.array(AmountStringSchema),
    historicalPriorityFeeRange: v.array(AmountStringSchema),
    historicalBaseFeeRange: v.array(AmountStringSchema),
    priorityFeeTrend: v.picklist(['up', 'down']),
    baseFeeTrend: v.picklist(['up', 'down']),
  }),
)

export type Eip1559FeesSchema = v.InferOutput<typeof Eip1559FeesSchema>

export const WsEstimateFeeResSchema = v.partial(
  v.object({
    feePerTx: AmountStringSchema,
    feePerUnit: AmountStringSchema,
    feeLimit: AmountStringSchema,
    eip1559: Eip1559FeesSchema,
  }),
)

export type WsEstimateFeeResSchema = v.InferOutput<typeof WsEstimateFeeResSchema>

export const FiatTickersSchema = v.object({ tickers: v.array(FiatTickerSchema) })

export type FiatTickersSchema = v.InferOutput<typeof FiatTickersSchema>

export const WsRpcCallResSchema = v.object({ data: v.string() })

export type WsRpcCallResSchema = v.InferOutput<typeof WsRpcCallResSchema>

export const MempoolTxidFilterEntriesSchema = v.partial(
  v.object({ entries: v.record(v.string(), v.string()), usedZeroedKey: v.boolean() }),
)

export type MempoolTxidFilterEntriesSchema = v.InferOutput<typeof MempoolTxidFilterEntriesSchema>

export const WsErrorDataSchema = v.object({ error: v.object({ message: v.string() }) })

export type WsErrorDataSchema = v.InferOutput<typeof WsErrorDataSchema>

export const WsResponseSchema = v.object({
  id: v.string(),
  data: v.pipe(
    v.union([
      WsInfoResSchema,
      WsBlockHashResSchema,
      BlockSchema,
      AddressSchema,
      v.array(UtxoSchema),
      TxSchema,
      WsEstimateFeeResSchema,
      ResultStringResponseSchema,
      FiatTickerSchema,
      FiatTickersSchema,
      AvailableVsCurrenciesSchema,
      WsRpcCallResSchema,
      MempoolTxidFilterEntriesSchema,
      WsErrorDataSchema,
      v.object({}),
    ]),
    v.description('Method-specific result, or WsErrorData on failure.'),
  ),
})

export type WsResponseSchema = v.InferOutput<typeof WsResponseSchema>

export const EthereumGasDataSchema = v.pipe(
  v.partial(
    v.object({
      baseFeePerGas: AmountStringSchema,
      blockGasUsed: AmountStringSchema,
      blockGasLimit: AmountStringSchema,
    }),
  ),
  v.description(
    "EVM block-level gas figures pushed with subscribeNewBlock notifications, used by the frontend to deterministically project the next block's EIP-1559 base fee. Decimal strings, omitted for pre-London blocks.\n",
  ),
)

export type EthereumGasDataSchema = v.InferOutput<typeof EthereumGasDataSchema>

export const WsNewBlockSchema = v.pipe(
  v.object({
    height: v.number(),
    hash: v.string(),
    evmData: v.pipe(
      v.union([EthereumGasDataSchema, v.null()]),
      v.description('EVM gas data for the EIP-1559 base-fee projection; null on non-EVM chains.'),
    ),
  }),
  v.description('Pushed to subscribeNewBlock subscribers when a new block is connected.'),
)

export type WsNewBlockSchema = v.InferOutput<typeof WsNewBlockSchema>
