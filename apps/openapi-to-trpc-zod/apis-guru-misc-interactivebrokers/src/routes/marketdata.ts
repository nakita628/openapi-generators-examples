import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const marketdataRouter = t.router({
  getMarketdataExchangeComponents: t.procedure
    .output(
      z.array(
        z.object({
          Complete: z.boolean().exactOptional(),
          ConId: z.number().exactOptional(),
          mapping: z
            .array(
              z.object({
                bit: z.number().exactOptional(),
                code: z.string().exactOptional(),
                exchange: z.string().exactOptional(),
              }),
            )
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketdataSnapshot: t.procedure
    .input(
      z.array(
        z.object({
          conid: z
            .number()
            .meta({
              description:
                'The internal IB identifier for the trading product specified as an integer.',
            })
            .exactOptional(),
          currency: z
            .string()
            .meta({ description: 'The currency in which the given pair trades.' })
            .exactOptional(),
          exchange: z
            .string()
            .meta({
              description:
                'The exchange on which the trading product is listed (required for type=STK).',
            })
            .exactOptional(),
          symbol: z
            .string()
            .meta({ description: 'The symbol that identifies the trading product.' })
            .exactOptional(),
          type: z
            .string()
            .meta({ description: 'The instrument type of the contract (CASH).' })
            .exactOptional(),
        }),
      ),
    )
    .output(
      z.array(
        z.object({
          Bid: z
            .object({
              market: z.number().exactOptional(),
              price: z.number().exactOptional(),
              size: z.number().exactOptional(),
            })
            .exactOptional(),
          Closing: z.object({ price: z.number().exactOptional() }).exactOptional(),
          Complete: z.boolean().exactOptional(),
          Conid: z.string().exactOptional(),
          Offer: z
            .object({
              market: z.number().exactOptional(),
              price: z.number().exactOptional(),
              size: z.number().exactOptional(),
            })
            .exactOptional(),
          Temporality: z
            .union([z.literal(0), z.literal(1)])
            .meta({ description: '0 = Real time data\n1 = Delayed data\n' })
            .exactOptional(),
          Trade: z
            .object({
              market: z.number().exactOptional(),
              price: z.number().exactOptional(),
              size: z.number().exactOptional(),
              time: z.number().exactOptional(),
            })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
