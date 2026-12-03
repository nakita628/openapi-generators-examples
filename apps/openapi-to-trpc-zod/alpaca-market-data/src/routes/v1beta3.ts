import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CryptoBarsRespSchema,
  CryptoHistoricalLocSchema,
  CryptoLatestBarsRespSchema,
  CryptoLatestLocSchema,
  CryptoLatestOrderbooksRespSchema,
  CryptoLatestQuotesRespSchema,
  CryptoLatestTradesRespSchema,
  CryptoQuotesRespSchema,
  CryptoSnapshotsRespSchema,
  CryptoTradesRespSchema,
  SortSchema,
} from '../components'

const t = initTRPC.create()

export const v1beta3Router = t.router({
  getV1beta3CryptoLocBars: t.procedure
    .input(
      z.object({
        loc: CryptoHistoricalLocSchema,
        symbols: z.string(),
        timeframe: z.string(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        limit: z.int().min(1).max(10000).default(1000).exactOptional(),
        page_token: z.string().exactOptional(),
        sort: z.intersection(SortSchema, z.string()).exactOptional(),
      }),
    )
    .output(CryptoBarsRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta3CryptoLocLatestBars: t.procedure
    .input(z.object({ loc: CryptoLatestLocSchema, symbols: z.string() }))
    .output(CryptoLatestBarsRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta3CryptoLocLatestOrderbooks: t.procedure
    .input(z.object({ loc: CryptoLatestLocSchema, symbols: z.string() }))
    .output(CryptoLatestOrderbooksRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta3CryptoLocLatestQuotes: t.procedure
    .input(z.object({ loc: CryptoLatestLocSchema, symbols: z.string() }))
    .output(CryptoLatestQuotesRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta3CryptoLocLatestTrades: t.procedure
    .input(z.object({ loc: CryptoLatestLocSchema, symbols: z.string() }))
    .output(CryptoLatestTradesRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta3CryptoLocQuotes: t.procedure
    .input(
      z.object({
        loc: CryptoHistoricalLocSchema,
        symbols: z.string(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        limit: z.int().min(1).max(10000).default(1000).exactOptional(),
        page_token: z.string().exactOptional(),
        sort: z.intersection(SortSchema, z.string()).exactOptional(),
      }),
    )
    .output(CryptoQuotesRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta3CryptoLocSnapshots: t.procedure
    .input(z.object({ loc: CryptoLatestLocSchema, symbols: z.string() }))
    .output(CryptoSnapshotsRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta3CryptoLocTrades: t.procedure
    .input(
      z.object({
        loc: CryptoHistoricalLocSchema,
        symbols: z.string(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        limit: z.int().min(1).max(10000).default(1000).exactOptional(),
        page_token: z.string().exactOptional(),
        sort: z.intersection(SortSchema, z.string()).exactOptional(),
      }),
    )
    .output(CryptoTradesRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
