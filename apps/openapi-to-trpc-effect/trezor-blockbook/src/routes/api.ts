import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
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

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiStatus: t.procedure.output(Schema.toStandardSchemaV1(SystemInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApi: t.procedure.output(Schema.toStandardSchemaV1(SystemInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2BlockIndexHeight: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          height: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BlockHashResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BlockBlockId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          blockId: Schema.String,
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          pageSize: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BlockSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RawblockBlockId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ blockId: Schema.String })))
    .output(Schema.toStandardSchemaV1(BlockRawSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BlockFilters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scriptType: Schema.String,
          lastN: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          from: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          to: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BlockFiltersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TxTxid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ txid: Schema.String, spending: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TxSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TxSpecificTxid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ txid: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({ description: 'Arbitrary chain-specific transaction payload.' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRawtxTxid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ txid: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SendtxHex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ hex: Schema.String.check(Schema.isPattern(/^[0-9a-fA-F]+$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SendTransactionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Sendtx: t.procedure
    .output(Schema.toStandardSchemaV1(SendTransactionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AddressAddress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String,
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          pageSize: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          from: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          to: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          details: Schema.Literals([
            'basic',
            'tokens',
            'tokenBalances',
            'txids',
            'txslight',
            'txs',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('txids'))),
          filter: Schema.optionalKey(
            Schema.Union([
              Schema.Literals(['inputs', 'outputs']),
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ]),
          ),
          contract: Schema.optionalKey(Schema.String),
          protocols: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['erc4626'] })),
          ),
          secondary: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['usd'] })),
          confirmedNonce: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AddressSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2XpubXpub: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          xpub: Schema.String,
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          pageSize: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          from: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          to: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          details: Schema.Literals([
            'basic',
            'tokens',
            'tokenBalances',
            'txids',
            'txslight',
            'txs',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('txids'))),
          tokens: Schema.Literals(['nonzero', 'used', 'derived']).pipe(
            Schema.withDecodingDefault(Effect.succeed('nonzero')),
          ),
          filter: Schema.optionalKey(
            Schema.Union([
              Schema.Literals(['inputs', 'outputs']),
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            ]),
          ),
          contract: Schema.optionalKey(Schema.String),
          protocols: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['erc4626'] })),
          ),
          secondary: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['usd'] })),
          gap: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(10000),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AddressSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UtxoDescriptor: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          descriptor: Schema.String,
          confirmed: Schema.optionalKey(Schema.Boolean),
          gap: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(10000),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UtxoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BalancehistoryDescriptor: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          fiatcurrency: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['usd'] })),
          groupBy: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          gap: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(10000),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BalanceHistorySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ContractContract: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contract: Schema.String,
          currency: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['usd'] })),
          protocols: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['erc4626'] })),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContractInfoResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EstimatefeeBlocks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          blocks: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          conservative: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResultStringResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FeestatsBlockId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ blockId: Schema.String })))
    .output(Schema.toStandardSchemaV1(FeeStatsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Tickers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          currency: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['usd'] })),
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          block: Schema.optionalKey(Schema.String),
          token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FiatTickerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MultiTickers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.String.check(Schema.isPattern(/^[0-9]+(,[0-9]+)*$/)).annotate({
            jsonSchemaExamples: ['1710000000,1720000000'],
          }),
          currency: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['usd'] })),
          token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(FiatTickerSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TickersList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.Union([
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
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AvailableVsCurrenciesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BlockIndexHeight: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          height: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BlockHashResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TxTxid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ txid: Schema.String })))
    .output(Schema.toStandardSchemaV1(LegacyObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AddressAddress: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String })))
    .output(Schema.toStandardSchemaV1(LegacyObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UtxoAddress: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(LegacyObjectSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BlockBlockId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ blockId: Schema.String })))
    .output(Schema.toStandardSchemaV1(LegacyObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EstimatefeeBlocks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          blocks: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResultStringResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SendtxHex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ hex: Schema.String.check(Schema.isPattern(/^[0-9a-fA-F]+$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SendTransactionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Sendtx: t.procedure
    .output(Schema.toStandardSchemaV1(SendTransactionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
