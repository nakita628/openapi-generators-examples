import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
  getApiStatus: t.procedure.output(SystemInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApi: t.procedure.output(SystemInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2BlockIndexHeight: t.procedure
    .input(v.object({ height: v.pipe(v.number(), v.integer(), v.minValue(0)) }))
    .output(BlockHashResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BlockBlockId: t.procedure
    .input(
      v.object({
        blockId: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))),
      }),
    )
    .output(BlockSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RawblockBlockId: t.procedure
    .input(v.object({ blockId: v.string() }))
    .output(BlockRawSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BlockFilters: t.procedure
    .input(
      v.object({
        scriptType: v.string(),
        lastN: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
        from: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        to: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
      }),
    )
    .output(BlockFiltersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TxTxid: t.procedure
    .input(v.object({ txid: v.string(), spending: v.optional(v.boolean()) }))
    .output(TxSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TxSpecificTxid: t.procedure
    .input(v.object({ txid: v.string() }))
    .output(v.pipe(v.any(), v.description('Arbitrary chain-specific transaction payload.')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRawtxTxid: t.procedure
    .input(v.object({ txid: v.string() }))
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SendtxHex: t.procedure
    .input(v.object({ hex: v.pipe(v.string(), v.regex(/^[0-9a-fA-F]+$/)) }))
    .output(SendTransactionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Sendtx: t.procedure.output(SendTransactionResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2AddressAddress: t.procedure
    .input(
      v.object({
        address: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))),
        from: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        to: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        details: v.optional(
          v.picklist(['basic', 'tokens', 'tokenBalances', 'txids', 'txslight', 'txs']),
          'txids',
        ),
        filter: v.optional(
          v.union([
            v.picklist(['inputs', 'outputs']),
            v.pipe(v.number(), v.integer(), v.minValue(0)),
          ]),
        ),
        contract: v.optional(v.string()),
        protocols: v.optional(v.array(v.pipe(v.string(), v.metadata({ examples: ['erc4626'] })))),
        secondary: v.optional(v.pipe(v.string(), v.metadata({ examples: ['usd'] }))),
        confirmedNonce: v.optional(v.boolean()),
      }),
    )
    .output(AddressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2XpubXpub: t.procedure
    .input(
      v.object({
        xpub: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))),
        from: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        to: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        details: v.optional(
          v.picklist(['basic', 'tokens', 'tokenBalances', 'txids', 'txslight', 'txs']),
          'txids',
        ),
        tokens: v.optional(v.picklist(['nonzero', 'used', 'derived']), 'nonzero'),
        filter: v.optional(
          v.union([
            v.picklist(['inputs', 'outputs']),
            v.pipe(v.number(), v.integer(), v.minValue(0)),
          ]),
        ),
        contract: v.optional(v.string()),
        protocols: v.optional(v.array(v.pipe(v.string(), v.metadata({ examples: ['erc4626'] })))),
        secondary: v.optional(v.pipe(v.string(), v.metadata({ examples: ['usd'] }))),
        gap: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10000))),
      }),
    )
    .output(AddressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UtxoDescriptor: t.procedure
    .input(
      v.object({
        descriptor: v.string(),
        confirmed: v.optional(v.boolean()),
        gap: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10000))),
      }),
    )
    .output(v.array(UtxoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BalancehistoryDescriptor: t.procedure
    .input(
      v.object({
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
        fiatcurrency: v.optional(v.pipe(v.string(), v.metadata({ examples: ['usd'] }))),
        groupBy: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
        gap: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10000))),
      }),
    )
    .output(v.array(BalanceHistorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ContractContract: t.procedure
    .input(
      v.object({
        contract: v.string(),
        currency: v.optional(v.pipe(v.string(), v.metadata({ examples: ['usd'] }))),
        protocols: v.optional(v.array(v.pipe(v.string(), v.metadata({ examples: ['erc4626'] })))),
      }),
    )
    .output(ContractInfoResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EstimatefeeBlocks: t.procedure
    .input(
      v.object({
        blocks: v.pipe(v.number(), v.integer(), v.minValue(1)),
        conservative: v.optional(v.boolean(), true),
      }),
    )
    .output(ResultStringResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FeestatsBlockId: t.procedure
    .input(v.object({ blockId: v.string() }))
    .output(FeeStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Tickers: t.procedure
    .input(
      v.partial(
        v.object({
          currency: v.pipe(v.string(), v.metadata({ examples: ['usd'] })),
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
          block: v.string(),
          token: v.string(),
        }),
      ),
    )
    .output(FiatTickerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MultiTickers: t.procedure
    .input(
      v.object({
        timestamp: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]+(,[0-9]+)*$/)),
          v.metadata({ examples: ['1710000000,1720000000'] }),
        ),
        currency: v.optional(v.pipe(v.string(), v.metadata({ examples: ['usd'] }))),
        token: v.optional(v.string()),
      }),
    )
    .output(v.array(FiatTickerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TickersList: t.procedure
    .input(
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
        token: v.optional(v.string()),
      }),
    )
    .output(AvailableVsCurrenciesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BlockIndexHeight: t.procedure
    .input(v.object({ height: v.pipe(v.number(), v.integer(), v.minValue(0)) }))
    .output(BlockHashResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TxTxid: t.procedure
    .input(v.object({ txid: v.string() }))
    .output(LegacyObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AddressAddress: t.procedure
    .input(v.object({ address: v.string() }))
    .output(LegacyObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UtxoAddress: t.procedure
    .input(v.object({ address: v.string() }))
    .output(v.array(LegacyObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BlockBlockId: t.procedure
    .input(v.object({ blockId: v.string() }))
    .output(LegacyObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EstimatefeeBlocks: t.procedure
    .input(v.object({ blocks: v.pipe(v.number(), v.integer(), v.minValue(1)) }))
    .output(ResultStringResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SendtxHex: t.procedure
    .input(v.object({ hex: v.pipe(v.string(), v.regex(/^[0-9a-fA-F]+$/)) }))
    .output(SendTransactionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Sendtx: t.procedure.output(SendTransactionResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
