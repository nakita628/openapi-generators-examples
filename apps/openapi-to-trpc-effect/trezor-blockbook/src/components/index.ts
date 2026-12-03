import { Effect, Schema, SchemaTransformation } from 'effect'

export const LegacyObjectSchema = Schema.Unknown.annotate({
  description: 'Legacy Bitcore Insight-compatible payload. Use API V2 for stable typed schemas.',
})

export type LegacyObjectSchema = Schema.Schema.Type<typeof LegacyObjectSchema>

export const ErrorResponseSchema = Schema.Struct({
  error: Schema.String.annotate({ description: 'Human-readable error message.' }),
})

export type ErrorResponseSchema = Schema.Schema.Type<typeof ErrorResponseSchema>

export const AmountStringSchema = Schema.String.check(Schema.isPattern(/^-?[0-9]+$/)).annotate({
  description: 'Integer amount in the lowest chain denomination, encoded as a string.',
  jsonSchemaExamples: ['100000000', '17177839694340'],
})

export type AmountStringSchema = Schema.Schema.Type<typeof AmountStringSchema>

export const TokenStandardSchema = Schema.Literals([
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
]).annotate({ description: 'Token standard name. Empty string means no token standard is known.' })

export type TokenStandardSchema = Schema.Schema.Type<typeof TokenStandardSchema>

export const BlockHashResponseSchema = Schema.Struct({ blockHash: Schema.String })

export type BlockHashResponseSchema = Schema.Schema.Type<typeof BlockHashResponseSchema>

export const ResultStringResponseSchema = Schema.Struct({
  result: Schema.String.annotate({
    description: 'Result string, usually a decimal amount in chain base currency.',
  }),
})

export type ResultStringResponseSchema = Schema.Schema.Type<typeof ResultStringResponseSchema>

export const SendTransactionResponseSchema = Schema.Struct({
  result: Schema.String.annotate({ description: 'Broadcast transaction id/hash.' }),
})

export type SendTransactionResponseSchema = Schema.Schema.Type<typeof SendTransactionResponseSchema>

export const AddressAliasSchema = Schema.Struct({
  Type: Schema.optionalKey(Schema.String),
  Alias: Schema.optionalKey(Schema.String),
})

export type AddressAliasSchema = Schema.Schema.Type<typeof AddressAliasSchema>

export const AddressAliasesSchema = Schema.Record(Schema.String, AddressAliasSchema)

export type AddressAliasesSchema = Schema.Schema.Type<typeof AddressAliasesSchema>

export const MultiTokenValueSchema = Schema.Struct({
  id: Schema.optionalKey(AmountStringSchema),
  value: Schema.optionalKey(AmountStringSchema),
})

export type MultiTokenValueSchema = Schema.Schema.Type<typeof MultiTokenValueSchema>

export const TokenTransferSchema = Schema.Struct({
  type: TokenStandardSchema.annotate({ jsonSchemaDeprecated: true }),
  standard: TokenStandardSchema,
  from: Schema.String,
  to: Schema.String,
  contract: Schema.String,
  name: Schema.optionalKey(Schema.String),
  symbol: Schema.optionalKey(Schema.String),
  decimals: Schema.Number.check(Schema.isInt()),
  value: Schema.optionalKey(AmountStringSchema),
  multiTokenValues: Schema.optionalKey(Schema.Array(MultiTokenValueSchema)),
})

export type TokenTransferSchema = Schema.Schema.Type<typeof TokenTransferSchema>

export const VinSchema = Schema.Struct({
  txid: Schema.optionalKey(Schema.String),
  vout: Schema.optionalKey(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  sequence: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  n: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  addresses: Schema.optionalKey(Schema.Array(Schema.String)),
  isAddress: Schema.Boolean,
  isOwn: Schema.optionalKey(Schema.Boolean),
  value: Schema.optionalKey(AmountStringSchema),
  hex: Schema.optionalKey(Schema.String),
  asm: Schema.optionalKey(Schema.String),
  coinbase: Schema.optionalKey(Schema.String),
})

export type VinSchema = Schema.Schema.Type<typeof VinSchema>

export const VoutSchema = Schema.Struct({
  value: Schema.optionalKey(AmountStringSchema),
  n: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  spent: Schema.optionalKey(Schema.Boolean),
  spentTxId: Schema.optionalKey(Schema.String),
  spentIndex: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  spentHeight: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  hex: Schema.optionalKey(Schema.String),
  asm: Schema.optionalKey(Schema.String),
  addresses: Schema.Union([Schema.Array(Schema.String), Schema.Null]),
  isAddress: Schema.Boolean,
  isOwn: Schema.optionalKey(Schema.Boolean),
  type: Schema.optionalKey(Schema.String),
})

export type VoutSchema = Schema.Schema.Type<typeof VoutSchema>

export const EthereumInternalTransferSchema = Schema.Struct({
  type: Schema.Number.check(Schema.isInt()),
  from: Schema.String,
  to: Schema.String,
  value: Schema.optionalKey(AmountStringSchema),
})

export type EthereumInternalTransferSchema = Schema.Schema.Type<
  typeof EthereumInternalTransferSchema
>

export const EthereumParsedInputParamSchema = Schema.Struct({
  type: Schema.String,
  values: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type EthereumParsedInputParamSchema = Schema.Schema.Type<
  typeof EthereumParsedInputParamSchema
>

export const EthereumParsedInputDataSchema = Schema.Struct({
  methodId: Schema.String.annotate({ description: 'First 4 bytes of the input data.' }),
  name: Schema.String.annotate({ description: 'Parsed function name when recognized.' }),
  function: Schema.optionalKey(
    Schema.String.annotate({ description: 'Full function signature when recognized.' }),
  ),
  params: Schema.optionalKey(Schema.Array(EthereumParsedInputParamSchema)),
  parsedDataTruncated: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True when input data exceeded the parse-size budget and parameters were not decoded.',
    }),
  ),
})

export type EthereumParsedInputDataSchema = Schema.Schema.Type<typeof EthereumParsedInputDataSchema>

export const EthereumSpecificSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  createdContract: Schema.optionalKey(Schema.String),
  status: Schema.Number.check(Schema.isInt()).annotate({
    description: '1 success, 0 failed, -1 pending.',
  }),
  error: Schema.optionalKey(Schema.String),
  nonce: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  gasLimit: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  gasUsed: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  gasPrice: Schema.optionalKey(AmountStringSchema),
  effectiveGasPrice: Schema.optionalKey(AmountStringSchema),
  maxPriorityFeePerGas: Schema.optionalKey(AmountStringSchema),
  maxFeePerGas: Schema.optionalKey(AmountStringSchema),
  baseFeePerGas: Schema.optionalKey(AmountStringSchema),
  l1Fee: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  l1FeeScalar: Schema.optionalKey(Schema.String),
  l1GasPrice: Schema.optionalKey(AmountStringSchema),
  l1GasUsed: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  data: Schema.optionalKey(Schema.String),
  parsedData: Schema.optionalKey(EthereumParsedInputDataSchema),
  internalTransfers: Schema.optionalKey(Schema.Array(EthereumInternalTransferSchema)),
})

export type EthereumSpecificSchema = Schema.Schema.Type<typeof EthereumSpecificSchema>

export const TxChainExtraDataSchema = Schema.Struct({
  payloadType: Schema.String.annotate({
    description: 'Discriminator for normalized chain-specific payloads, for example tron.',
  }),
  payload: Schema.optionalKey(Schema.Unknown),
})

export type TxChainExtraDataSchema = Schema.Schema.Type<typeof TxChainExtraDataSchema>

export const AccountChainExtraDataSchema = Schema.Struct({
  payloadType: Schema.String,
  payload: Schema.optionalKey(Schema.Unknown),
})

export type AccountChainExtraDataSchema = Schema.Schema.Type<typeof AccountChainExtraDataSchema>

export const TxSchema = Schema.Struct({
  txid: Schema.String,
  version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  lockTime: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  vin: Schema.Array(VinSchema),
  vout: Schema.Array(VoutSchema),
  blockHash: Schema.optionalKey(Schema.String),
  blockHeight: Schema.Number.check(Schema.isInt()).annotate({
    description: '-1 for unconfirmed transactions.',
  }),
  confirmations: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  confirmationETABlocks: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  confirmationETASeconds: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  blockTime: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  vsize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  value: Schema.optionalKey(AmountStringSchema),
  valueIn: Schema.optionalKey(AmountStringSchema),
  fees: Schema.optionalKey(AmountStringSchema),
  hex: Schema.optionalKey(Schema.String),
  rbf: Schema.optionalKey(Schema.Boolean),
  coinSpecificData: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'Raw blockchain-specific transaction data.' }),
  ),
  chainExtraData: Schema.optionalKey(TxChainExtraDataSchema),
  tokenTransfers: Schema.optionalKey(Schema.Array(TokenTransferSchema)),
  ethereumSpecific: Schema.optionalKey(EthereumSpecificSchema),
  addressAliases: Schema.optionalKey(AddressAliasesSchema),
})

export type TxSchema = Schema.Schema.Type<typeof TxSchema>

export const FeeStatsSchema = Schema.Struct({
  txCount: Schema.Number.check(Schema.isInt()),
  totalFeesSat: Schema.optionalKey(AmountStringSchema),
  averageFeePerKb: Schema.Number,
  decilesFeePerKb: Schema.Array(Schema.Number),
})

export type FeeStatsSchema = Schema.Schema.Type<typeof FeeStatsSchema>

export const Erc4626TokenMetadataSchema = Schema.Struct({
  contract: Schema.String,
  name: Schema.optionalKey(Schema.String),
  symbol: Schema.optionalKey(Schema.String),
  decimals: Schema.Number.check(Schema.isInt()),
})

export type Erc4626TokenMetadataSchema = Schema.Schema.Type<typeof Erc4626TokenMetadataSchema>

export const Erc4626TokenSchema = Schema.Struct({
  asset: Schema.optionalKey(Erc4626TokenMetadataSchema),
  share: Schema.optionalKey(Erc4626TokenMetadataSchema),
  totalAssets: Schema.optionalKey(AmountStringSchema),
  convertToAssets1Share: Schema.optionalKey(AmountStringSchema),
  convertToShares1Asset: Schema.optionalKey(AmountStringSchema),
  previewDeposit1Asset: Schema.optionalKey(AmountStringSchema),
  previewRedeem1Share: Schema.optionalKey(AmountStringSchema),
  error: Schema.optionalKey(Schema.String),
})

export type Erc4626TokenSchema = Schema.Schema.Type<typeof Erc4626TokenSchema>

export const ContractInfoProtocolsSchema = Schema.Struct({
  erc4626: Schema.optionalKey(Erc4626TokenSchema),
})

export type ContractInfoProtocolsSchema = Schema.Schema.Type<typeof ContractInfoProtocolsSchema>

export const ContractInfoRatesSchema = Schema.Struct({
  baseRate: Schema.optionalKey(Schema.Number),
  currency: Schema.optionalKey(Schema.String),
  secondaryRate: Schema.optionalKey(Schema.Number),
})

export type ContractInfoRatesSchema = Schema.Schema.Type<typeof ContractInfoRatesSchema>

export const ContractInfoResultSchema = Schema.Struct({
  type: TokenStandardSchema.annotate({ jsonSchemaDeprecated: true }),
  standard: TokenStandardSchema,
  contract: Schema.String,
  name: Schema.String,
  symbol: Schema.String,
  decimals: Schema.Number.check(Schema.isInt()),
  createdInBlock: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  destructedInBlock: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  rates: Schema.optionalKey(ContractInfoRatesSchema),
  protocols: Schema.optionalKey(ContractInfoProtocolsSchema),
  blockHeight: Schema.Number.check(Schema.isInt()),
})

export type ContractInfoResultSchema = Schema.Schema.Type<typeof ContractInfoResultSchema>

export const TokenSchema = Schema.Struct({
  type: TokenStandardSchema.annotate({ jsonSchemaDeprecated: true }),
  standard: TokenStandardSchema,
  name: Schema.String,
  path: Schema.optionalKey(Schema.String),
  contract: Schema.optionalKey(Schema.String),
  transfers: Schema.Number.check(Schema.isInt()),
  symbol: Schema.optionalKey(Schema.String),
  decimals: Schema.Number.check(Schema.isInt()),
  balance: Schema.optionalKey(AmountStringSchema),
  baseValue: Schema.optionalKey(Schema.Number),
  secondaryValue: Schema.optionalKey(Schema.Number),
  ids: Schema.optionalKey(Schema.Array(AmountStringSchema)),
  multiTokenValues: Schema.optionalKey(Schema.Array(MultiTokenValueSchema)),
  totalReceived: Schema.optionalKey(AmountStringSchema),
  totalSent: Schema.optionalKey(AmountStringSchema),
  protocols: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Indexed protocol identifiers such as erc4626.',
    }),
  ),
})

export type TokenSchema = Schema.Schema.Type<typeof TokenSchema>

export const StakingPoolSchema = Schema.Struct({
  contract: Schema.String,
  name: Schema.String,
  pendingBalance: Schema.optionalKey(AmountStringSchema),
  pendingDepositedBalance: Schema.optionalKey(AmountStringSchema),
  depositedBalance: Schema.optionalKey(AmountStringSchema),
  withdrawTotalAmount: Schema.optionalKey(AmountStringSchema),
  claimableAmount: Schema.optionalKey(AmountStringSchema),
  restakedReward: Schema.optionalKey(AmountStringSchema),
  autocompoundBalance: Schema.optionalKey(AmountStringSchema),
})

export type StakingPoolSchema = Schema.Schema.Type<typeof StakingPoolSchema>

export const AddressSchema = Schema.Struct({
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  totalPages: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  itemsOnPage: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  address: Schema.String,
  balance: Schema.optionalKey(AmountStringSchema),
  totalReceived: Schema.optionalKey(AmountStringSchema),
  totalSent: Schema.optionalKey(AmountStringSchema),
  unconfirmedBalance: Schema.optionalKey(AmountStringSchema),
  unconfirmedTxs: Schema.Number.check(Schema.isInt()),
  unconfirmedSending: Schema.optionalKey(AmountStringSchema),
  unconfirmedReceiving: Schema.optionalKey(AmountStringSchema),
  immatureBalance: Schema.optionalKey(AmountStringSchema),
  txs: Schema.Number.check(Schema.isInt()),
  addrTxCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  nonTokenTxs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  internalTxs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  transactions: Schema.optionalKey(Schema.Array(TxSchema)),
  txids: Schema.optionalKey(Schema.Array(Schema.String)),
  nonce: Schema.optionalKey(Schema.String),
  confirmedNonce: Schema.optionalKey(Schema.String),
  usedTokens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  tokens: Schema.optionalKey(Schema.Array(TokenSchema)),
  secondaryValue: Schema.optionalKey(Schema.Number),
  tokensBaseValue: Schema.optionalKey(Schema.Number),
  tokensSecondaryValue: Schema.optionalKey(Schema.Number),
  totalBaseValue: Schema.optionalKey(Schema.Number),
  totalSecondaryValue: Schema.optionalKey(Schema.Number),
  contractInfo: Schema.optionalKey(ContractInfoResultSchema),
  erc20Contract: Schema.optionalKey(
    ContractInfoResultSchema.annotate({ jsonSchemaDeprecated: true }),
  ),
  addressAliases: Schema.optionalKey(AddressAliasesSchema),
  stakingPools: Schema.optionalKey(Schema.Array(StakingPoolSchema)),
  chainExtraData: Schema.optionalKey(AccountChainExtraDataSchema),
})

export type AddressSchema = Schema.Schema.Type<typeof AddressSchema>

export const UtxoSchema = Schema.Struct({
  txid: Schema.String,
  vout: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  value: Schema.optionalKey(AmountStringSchema),
  height: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  confirmations: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  address: Schema.optionalKey(Schema.String),
  path: Schema.optionalKey(Schema.String),
  lockTime: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  coinbase: Schema.optionalKey(Schema.Boolean),
})

export type UtxoSchema = Schema.Schema.Type<typeof UtxoSchema>

export const BalanceHistorySchema = Schema.Struct({
  time: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  txs: Schema.Number.check(Schema.isInt()),
  received: Schema.optionalKey(AmountStringSchema),
  sent: Schema.optionalKey(AmountStringSchema),
  sentToSelf: Schema.optionalKey(AmountStringSchema),
  rates: Schema.optionalKey(Schema.Record(Schema.String, Schema.Number)),
  txid: Schema.optionalKey(Schema.String),
})

export type BalanceHistorySchema = Schema.Schema.Type<typeof BalanceHistorySchema>

export const BlockSchema = Schema.Struct({
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  totalPages: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  itemsOnPage: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  hash: Schema.String,
  previousBlockHash: Schema.optionalKey(Schema.String),
  nextBlockHash: Schema.optionalKey(Schema.String),
  height: Schema.Number.check(Schema.isInt()),
  confirmations: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  time: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  version: Schema.optionalKey(Schema.Union([Schema.String, Schema.Number.check(Schema.isInt())])),
  merkleRoot: Schema.optionalKey(Schema.String),
  nonce: Schema.optionalKey(Schema.String),
  bits: Schema.optionalKey(Schema.String),
  difficulty: Schema.optionalKey(Schema.String),
  tx: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Transaction ids when full transactions are not returned.',
    }),
  ),
  txCount: Schema.Number.check(Schema.isInt()),
  txs: Schema.optionalKey(
    Schema.Array(TxSchema).annotate({ description: 'Full transaction details for this page.' }),
  ),
  addressAliases: Schema.optionalKey(AddressAliasesSchema),
})

export type BlockSchema = Schema.Schema.Type<typeof BlockSchema>

export const BlockRawSchema = Schema.Struct({ hex: Schema.String })

export type BlockRawSchema = Schema.Schema.Type<typeof BlockRawSchema>

export const BlockFiltersSchema = Schema.Struct({
  P: Schema.Number.check(Schema.isInt()),
  M: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  zeroedKey: Schema.Boolean,
  blockFilters: Schema.Record(
    Schema.String,
    Schema.Struct({ blockHash: Schema.String, filter: Schema.String }),
  ),
})

export type BlockFiltersSchema = Schema.Schema.Type<typeof BlockFiltersSchema>

export const BackendInfoSchema = Schema.Struct({
  error: Schema.optionalKey(Schema.String),
  chain: Schema.optionalKey(Schema.String),
  blocks: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  headers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  bestBlockHash: Schema.optionalKey(Schema.String),
  difficulty: Schema.optionalKey(Schema.String),
  sizeOnDisk: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  version: Schema.optionalKey(Schema.String),
  subversion: Schema.optionalKey(Schema.String),
  protocolVersion: Schema.optionalKey(Schema.String),
  timeOffset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  warnings: Schema.optionalKey(Schema.String),
  consensus_version: Schema.optionalKey(Schema.String),
  consensus: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'Chain-specific consensus data.' }),
  ),
})

export type BackendInfoSchema = Schema.Schema.Type<typeof BackendInfoSchema>

export const InternalStateColumnSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  rows: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  keyBytes: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  valueBytes: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  updated: Schema.optionalKey(Schema.String),
})

export type InternalStateColumnSchema = Schema.Schema.Type<typeof InternalStateColumnSchema>

export const BlockbookInfoSchema = Schema.Struct({
  coin: Schema.String,
  network: Schema.String,
  host: Schema.String,
  version: Schema.String,
  gitCommit: Schema.String,
  buildTime: Schema.String,
  syncMode: Schema.Boolean,
  initialSync: Schema.Boolean,
  inSync: Schema.Boolean,
  bestHeight: Schema.Number.check(Schema.isInt()),
  lastBlockTime: Schema.optionalKey(Schema.String),
  inSyncMempool: Schema.optionalKey(Schema.Boolean),
  lastMempoolTime: Schema.optionalKey(Schema.String),
  mempoolSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  decimals: Schema.Number.check(Schema.isInt()),
  dbSize: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  hasFiatRates: Schema.optionalKey(Schema.Boolean),
  hasTokenFiatRates: Schema.optionalKey(Schema.Boolean),
  currentFiatRatesTime: Schema.optionalKey(Schema.String),
  historicalFiatRatesTime: Schema.optionalKey(Schema.String),
  historicalTokenFiatRatesTime: Schema.optionalKey(Schema.String),
  supportedStakingPools: Schema.optionalKey(Schema.Array(Schema.String)),
  dbSizeFromColumns: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  dbColumns: Schema.optionalKey(Schema.Array(InternalStateColumnSchema)),
  about: Schema.String,
})

export type BlockbookInfoSchema = Schema.Schema.Type<typeof BlockbookInfoSchema>

export const SystemInfoSchema = Schema.Struct({
  blockbook: Schema.optionalKey(BlockbookInfoSchema),
  backend: Schema.optionalKey(BackendInfoSchema),
})

export type SystemInfoSchema = Schema.Schema.Type<typeof SystemInfoSchema>

export const FiatTickerSchema = Schema.Struct({
  ts: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  rates: Schema.Record(Schema.String, Schema.Number),
  error: Schema.optionalKey(Schema.String),
})

export type FiatTickerSchema = Schema.Schema.Type<typeof FiatTickerSchema>

export const AvailableVsCurrenciesSchema = Schema.Struct({
  ts: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  available_currencies: Schema.Array(Schema.String),
  error: Schema.optionalKey(Schema.String),
})

export type AvailableVsCurrenciesSchema = Schema.Schema.Type<typeof AvailableVsCurrenciesSchema>

export const WsPrivatePendingSchema = Schema.Struct({
  nonces: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
  txids: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({
  description:
    'Ethereum-like only: the private (alternative send-tx / relay) transactions the wallet knows are in flight for the queried address. Only nonces drive behavior; txids are reserved for future use. See docs/evm-send.md.',
})

export type WsPrivatePendingSchema = Schema.Schema.Type<typeof WsPrivatePendingSchema>

export const WsAccountInfoReqSchema = Schema.Struct({
  descriptor: Schema.String,
  details: Schema.optionalKey(
    Schema.Literals(['basic', 'tokens', 'tokenBalances', 'txids', 'txslight', 'txs']),
  ),
  tokens: Schema.optionalKey(Schema.Literals(['derived', 'used', 'nonzero'])),
  protocols: Schema.optionalKey(Schema.Array(Schema.String)),
  pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  from: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  to: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  contractFilter: Schema.optionalKey(Schema.String),
  secondaryCurrency: Schema.optionalKey(Schema.String),
  gap: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  confirmedNonce: Schema.optionalKey(Schema.Boolean),
  privatePending: Schema.optionalKey(WsPrivatePendingSchema),
})

export type WsAccountInfoReqSchema = Schema.Schema.Type<typeof WsAccountInfoReqSchema>

export const WsContractInfoReqSchema = Schema.Struct({
  contract: Schema.String,
  currency: Schema.optionalKey(Schema.String),
  protocols: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type WsContractInfoReqSchema = Schema.Schema.Type<typeof WsContractInfoReqSchema>

export const WsBlockHashReqSchema = Schema.Struct({
  height: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
})

export type WsBlockHashReqSchema = Schema.Schema.Type<typeof WsBlockHashReqSchema>

export const WsBlockReqSchema = Schema.Struct({
  id: Schema.String,
  pageSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(10000)),
  ),
  page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type WsBlockReqSchema = Schema.Schema.Type<typeof WsBlockReqSchema>

export const WsAccountUtxoReqSchema = Schema.Struct({ descriptor: Schema.String })

export type WsAccountUtxoReqSchema = Schema.Schema.Type<typeof WsAccountUtxoReqSchema>

export const WsBalanceHistoryReqSchema = Schema.Struct({
  descriptor: Schema.String,
  from: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  to: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  currencies: Schema.optionalKey(Schema.Array(Schema.String)),
  gap: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  groupBy: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type WsBalanceHistoryReqSchema = Schema.Schema.Type<typeof WsBalanceHistoryReqSchema>

export const WsTransactionReqSchema = Schema.Struct({ txid: Schema.String })

export type WsTransactionReqSchema = Schema.Schema.Type<typeof WsTransactionReqSchema>

export const WsTransactionSpecificReqSchema = Schema.Struct({ txid: Schema.String })

export type WsTransactionSpecificReqSchema = Schema.Schema.Type<
  typeof WsTransactionSpecificReqSchema
>

export const WsEstimateFeeReqSchema = Schema.Struct({
  blocks: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  specific: Schema.optionalKey(
    Schema.Struct({
      conservative: Schema.optionalKey(Schema.Boolean),
      txsize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      from: Schema.optionalKey(Schema.String),
      to: Schema.optionalKey(Schema.String),
      data: Schema.optionalKey(Schema.String),
      value: Schema.optionalKey(Schema.String),
      privatePending: Schema.optionalKey(WsPrivatePendingSchema),
    }),
  ),
})

export type WsEstimateFeeReqSchema = Schema.Schema.Type<typeof WsEstimateFeeReqSchema>

export const WsSendTransactionReqSchema = Schema.Struct({
  hex: Schema.optionalKey(Schema.String),
  disableAlternativeRpc: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
})

export type WsSendTransactionReqSchema = Schema.Schema.Type<typeof WsSendTransactionReqSchema>

export const WsMempoolFiltersReqSchema = Schema.Struct({
  scriptType: Schema.String,
  fromTimestamp: Schema.Number.check(Schema.isInt()),
  M: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type WsMempoolFiltersReqSchema = Schema.Schema.Type<typeof WsMempoolFiltersReqSchema>

export const WsBlockFilterReqSchema = Schema.Struct({
  scriptType: Schema.String,
  blockHash: Schema.String,
  M: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type WsBlockFilterReqSchema = Schema.Schema.Type<typeof WsBlockFilterReqSchema>

export const WsBlockFiltersBatchReqSchema = Schema.Struct({
  scriptType: Schema.String,
  bestKnownBlockHash: Schema.String,
  pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  M: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type WsBlockFiltersBatchReqSchema = Schema.Schema.Type<typeof WsBlockFiltersBatchReqSchema>

export const WsRpcCallReqSchema = Schema.Struct({
  from: Schema.optionalKey(Schema.String),
  to: Schema.String,
  data: Schema.String,
})

export type WsRpcCallReqSchema = Schema.Schema.Type<typeof WsRpcCallReqSchema>

export const WsSubscribeAddressesReqSchema = Schema.Struct({
  addresses: Schema.Array(Schema.String),
  newBlockTxs: Schema.optionalKey(Schema.Boolean),
})

export type WsSubscribeAddressesReqSchema = Schema.Schema.Type<typeof WsSubscribeAddressesReqSchema>

export const WsSubscribeFiatRatesReqSchema = Schema.Struct({
  currency: Schema.optionalKey(Schema.String),
  tokens: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type WsSubscribeFiatRatesReqSchema = Schema.Schema.Type<typeof WsSubscribeFiatRatesReqSchema>

export const WsCurrentFiatRatesReqSchema = Schema.Struct({
  currencies: Schema.optionalKey(Schema.Array(Schema.String)),
  token: Schema.optionalKey(Schema.String),
})

export type WsCurrentFiatRatesReqSchema = Schema.Schema.Type<typeof WsCurrentFiatRatesReqSchema>

export const WsFiatRatesForTimestampsReqSchema = Schema.Struct({
  timestamps: Schema.Array(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  currencies: Schema.optionalKey(Schema.Array(Schema.String)),
  token: Schema.optionalKey(Schema.String),
})

export type WsFiatRatesForTimestampsReqSchema = Schema.Schema.Type<
  typeof WsFiatRatesForTimestampsReqSchema
>

export const WsFiatRatesTickersListReqSchema = Schema.Struct({
  timestamp: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  token: Schema.optionalKey(Schema.String),
})

export type WsFiatRatesTickersListReqSchema = Schema.Schema.Type<
  typeof WsFiatRatesTickersListReqSchema
>

export const WsRequestSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Client-chosen request id echoed by the response.' }),
  method: Schema.Literals([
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
  params: Schema.optionalKey(
    Schema.Union([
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
      Schema.Struct({}).annotate({
        description:
          'Empty parameter object for methods such as getInfo, ping, and unsubscribe methods.',
      }),
    ]).annotate({ description: 'Method-specific request parameters.' }),
  ),
})

export type WsRequestSchema = Schema.Schema.Type<typeof WsRequestSchema>

export const WsBackendInfoSchema = Schema.Struct({
  version: Schema.optionalKey(Schema.String),
  subversion: Schema.optionalKey(Schema.String),
  consensus_version: Schema.optionalKey(Schema.String),
  consensus: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'Chain-specific consensus data.' }),
  ),
})

export type WsBackendInfoSchema = Schema.Schema.Type<typeof WsBackendInfoSchema>

export const WsInfoResSchema = Schema.Struct({
  name: Schema.String,
  shortcut: Schema.String,
  network: Schema.String,
  decimals: Schema.Number.check(Schema.isInt()),
  version: Schema.String,
  bestHeight: Schema.Number.check(Schema.isInt()),
  bestHash: Schema.String,
  block0Hash: Schema.String,
  testnet: Schema.Boolean,
  backend: WsBackendInfoSchema,
})

export type WsInfoResSchema = Schema.Schema.Type<typeof WsInfoResSchema>

export const WsBlockHashResSchema = Schema.Struct({ hash: Schema.String })

export type WsBlockHashResSchema = Schema.Schema.Type<typeof WsBlockHashResSchema>

export const Eip1559FeeSchema = Schema.Struct({
  maxFeePerGas: Schema.optionalKey(AmountStringSchema),
  maxPriorityFeePerGas: Schema.optionalKey(AmountStringSchema),
  minWaitTimeEstimate: Schema.optionalKey(Schema.Number),
  maxWaitTimeEstimate: Schema.optionalKey(Schema.Number),
})

export type Eip1559FeeSchema = Schema.Schema.Type<typeof Eip1559FeeSchema>

export const Eip1559FeesSchema = Schema.Struct({
  baseFeePerGas: Schema.optionalKey(AmountStringSchema),
  low: Schema.optionalKey(Eip1559FeeSchema),
  medium: Schema.optionalKey(Eip1559FeeSchema),
  high: Schema.optionalKey(Eip1559FeeSchema),
  instant: Schema.optionalKey(Eip1559FeeSchema),
  networkCongestion: Schema.optionalKey(Schema.Number),
  latestPriorityFeeRange: Schema.optionalKey(Schema.Array(AmountStringSchema)),
  historicalPriorityFeeRange: Schema.optionalKey(Schema.Array(AmountStringSchema)),
  historicalBaseFeeRange: Schema.optionalKey(Schema.Array(AmountStringSchema)),
  priorityFeeTrend: Schema.optionalKey(Schema.Literals(['up', 'down'])),
  baseFeeTrend: Schema.optionalKey(Schema.Literals(['up', 'down'])),
})

export type Eip1559FeesSchema = Schema.Schema.Type<typeof Eip1559FeesSchema>

export const WsEstimateFeeResSchema = Schema.Struct({
  feePerTx: Schema.optionalKey(AmountStringSchema),
  feePerUnit: Schema.optionalKey(AmountStringSchema),
  feeLimit: Schema.optionalKey(AmountStringSchema),
  eip1559: Schema.optionalKey(Eip1559FeesSchema),
})

export type WsEstimateFeeResSchema = Schema.Schema.Type<typeof WsEstimateFeeResSchema>

export const FiatTickersSchema = Schema.Struct({ tickers: Schema.Array(FiatTickerSchema) })

export type FiatTickersSchema = Schema.Schema.Type<typeof FiatTickersSchema>

export const WsRpcCallResSchema = Schema.Struct({ data: Schema.String })

export type WsRpcCallResSchema = Schema.Schema.Type<typeof WsRpcCallResSchema>

export const MempoolTxidFilterEntriesSchema = Schema.Struct({
  entries: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  usedZeroedKey: Schema.optionalKey(Schema.Boolean),
})

export type MempoolTxidFilterEntriesSchema = Schema.Schema.Type<
  typeof MempoolTxidFilterEntriesSchema
>

export const WsErrorDataSchema = Schema.Struct({ error: Schema.Struct({ message: Schema.String }) })

export type WsErrorDataSchema = Schema.Schema.Type<typeof WsErrorDataSchema>

export const WsResponseSchema = Schema.Struct({
  id: Schema.String,
  data: Schema.Union([
    WsInfoResSchema,
    WsBlockHashResSchema,
    BlockSchema,
    AddressSchema,
    Schema.Array(UtxoSchema),
    TxSchema,
    WsEstimateFeeResSchema,
    ResultStringResponseSchema,
    FiatTickerSchema,
    FiatTickersSchema,
    AvailableVsCurrenciesSchema,
    WsRpcCallResSchema,
    MempoolTxidFilterEntriesSchema,
    WsErrorDataSchema,
    Schema.Struct({}),
  ]).annotate({ description: 'Method-specific result, or WsErrorData on failure.' }),
})

export type WsResponseSchema = Schema.Schema.Type<typeof WsResponseSchema>

export const EthereumGasDataSchema = Schema.Struct({
  baseFeePerGas: Schema.optionalKey(AmountStringSchema),
  blockGasUsed: Schema.optionalKey(AmountStringSchema),
  blockGasLimit: Schema.optionalKey(AmountStringSchema),
}).annotate({
  description:
    "EVM block-level gas figures pushed with subscribeNewBlock notifications, used by the frontend to deterministically project the next block's EIP-1559 base fee. Decimal strings, omitted for pre-London blocks.\n",
})

export type EthereumGasDataSchema = Schema.Schema.Type<typeof EthereumGasDataSchema>

export const WsNewBlockSchema = Schema.Struct({
  height: Schema.Number,
  hash: Schema.String,
  evmData: Schema.Union([EthereumGasDataSchema, Schema.Null]).annotate({
    description: 'EVM gas data for the EIP-1559 base-fee projection; null on non-EVM chains.',
  }),
}).annotate({
  description: 'Pushed to subscribeNewBlock subscribers when a new block is connected.',
})

export type WsNewBlockSchema = Schema.Schema.Type<typeof WsNewBlockSchema>
