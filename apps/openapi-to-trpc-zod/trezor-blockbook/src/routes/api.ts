import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiStatus: t.procedure.output(SystemInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApi: t.procedure.output(SystemInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2BlockIndexHeight: t.procedure
    .input(z.object({ height: z.int().min(0) }))
    .output(BlockHashResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BlockBlockId: t.procedure
    .input(
      z.object({
        blockId: z.string(),
        page: z.int().min(1).exactOptional(),
        pageSize: z.int().min(1).max(1000).exactOptional(),
      }),
    )
    .output(BlockSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2RawblockBlockId: t.procedure
    .input(z.object({ blockId: z.string() }))
    .output(BlockRawSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BlockFilters: t.procedure
    .input(
      z.object({
        scriptType: z.string(),
        lastN: z.int().min(1).exactOptional(),
        from: z.int().min(0).exactOptional(),
        to: z.int().min(0).exactOptional(),
      }),
    )
    .output(BlockFiltersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TxTxid: t.procedure
    .input(z.object({ txid: z.string(), spending: z.boolean().exactOptional() }))
    .output(TxSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TxSpecificTxid: t.procedure
    .input(z.object({ txid: z.string() }))
    .output(z.any().meta({ description: 'Arbitrary chain-specific transaction payload.' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRawtxTxid: t.procedure
    .input(z.object({ txid: z.string() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2SendtxHex: t.procedure
    .input(z.object({ hex: z.string().regex(/^[0-9a-fA-F]+$/) }))
    .output(SendTransactionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2Sendtx: t.procedure.output(SendTransactionResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2AddressAddress: t.procedure
    .input(
      z.object({
        address: z.string(),
        page: z.int().min(1).exactOptional(),
        pageSize: z.int().min(1).max(1000).exactOptional(),
        from: z.int().min(0).exactOptional(),
        to: z.int().min(0).exactOptional(),
        details: z
          .enum(['basic', 'tokens', 'tokenBalances', 'txids', 'txslight', 'txs'])
          .default('txids')
          .exactOptional(),
        filter: z.xor([z.enum(['inputs', 'outputs']), z.int().min(0)]).exactOptional(),
        contract: z.string().exactOptional(),
        protocols: z.array(z.string().meta({ examples: ['erc4626'] })).exactOptional(),
        secondary: z
          .string()
          .meta({ examples: ['usd'] })
          .exactOptional(),
        confirmedNonce: z.boolean().exactOptional(),
      }),
    )
    .output(AddressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2XpubXpub: t.procedure
    .input(
      z.object({
        xpub: z.string(),
        page: z.int().min(1).exactOptional(),
        pageSize: z.int().min(1).max(1000).exactOptional(),
        from: z.int().min(0).exactOptional(),
        to: z.int().min(0).exactOptional(),
        details: z
          .enum(['basic', 'tokens', 'tokenBalances', 'txids', 'txslight', 'txs'])
          .default('txids')
          .exactOptional(),
        tokens: z.enum(['nonzero', 'used', 'derived']).default('nonzero').exactOptional(),
        filter: z.xor([z.enum(['inputs', 'outputs']), z.int().min(0)]).exactOptional(),
        contract: z.string().exactOptional(),
        protocols: z.array(z.string().meta({ examples: ['erc4626'] })).exactOptional(),
        secondary: z
          .string()
          .meta({ examples: ['usd'] })
          .exactOptional(),
        gap: z.int().min(0).max(10000).exactOptional(),
      }),
    )
    .output(AddressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2UtxoDescriptor: t.procedure
    .input(
      z.object({
        descriptor: z.string(),
        confirmed: z.boolean().exactOptional(),
        gap: z.int().min(0).max(10000).exactOptional(),
      }),
    )
    .output(z.array(UtxoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2BalancehistoryDescriptor: t.procedure
    .input(
      z.object({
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
        fiatcurrency: z
          .string()
          .meta({ examples: ['usd'] })
          .exactOptional(),
        groupBy: z.int().min(1).exactOptional(),
        gap: z.int().min(0).max(10000).exactOptional(),
      }),
    )
    .output(z.array(BalanceHistorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2ContractContract: t.procedure
    .input(
      z.object({
        contract: z.string(),
        currency: z
          .string()
          .meta({ examples: ['usd'] })
          .exactOptional(),
        protocols: z.array(z.string().meta({ examples: ['erc4626'] })).exactOptional(),
      }),
    )
    .output(ContractInfoResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2EstimatefeeBlocks: t.procedure
    .input(
      z.object({ blocks: z.int().min(1), conservative: z.boolean().default(true).exactOptional() }),
    )
    .output(ResultStringResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2FeestatsBlockId: t.procedure
    .input(z.object({ blockId: z.string() }))
    .output(FeeStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Tickers: t.procedure
    .input(
      z.object({
        currency: z
          .string()
          .meta({ examples: ['usd'] })
          .exactOptional(),
        timestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        block: z.string().exactOptional(),
        token: z.string().exactOptional(),
      }),
    )
    .output(FiatTickerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2MultiTickers: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2TickersList: t.procedure
    .input(
      z.object({
        timestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        token: z.string().exactOptional(),
      }),
    )
    .output(AvailableVsCurrenciesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BlockIndexHeight: t.procedure
    .input(z.object({ height: z.int().min(0) }))
    .output(BlockHashResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TxTxid: t.procedure
    .input(z.object({ txid: z.string() }))
    .output(LegacyObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AddressAddress: t.procedure
    .input(z.object({ address: z.string() }))
    .output(LegacyObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UtxoAddress: t.procedure
    .input(z.object({ address: z.string() }))
    .output(z.array(LegacyObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BlockBlockId: t.procedure
    .input(z.object({ blockId: z.string() }))
    .output(LegacyObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EstimatefeeBlocks: t.procedure
    .input(z.object({ blocks: z.int().min(1) }))
    .output(ResultStringResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SendtxHex: t.procedure
    .input(z.object({ hex: z.string().regex(/^[0-9a-fA-F]+$/) }))
    .output(SendTransactionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Sendtx: t.procedure.output(SendTransactionResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
