import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const marketdataRouter = t.router({
  getMarketdataExchangeComponents: t.procedure
    .output(
      v.array(
        v.partial(
          v.object({
            Complete: v.boolean(),
            ConId: v.number(),
            mapping: v.array(
              v.partial(v.object({ bit: v.number(), code: v.string(), exchange: v.string() })),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketdataSnapshot: t.procedure
    .input(
      v.array(
        v.partial(
          v.object({
            conid: v.pipe(
              v.number(),
              v.description(
                'The internal IB identifier for the trading product specified as an integer.',
              ),
            ),
            currency: v.pipe(
              v.string(),
              v.description('The currency in which the given pair trades.'),
            ),
            exchange: v.pipe(
              v.string(),
              v.description(
                'The exchange on which the trading product is listed (required for type=STK).',
              ),
            ),
            symbol: v.pipe(
              v.string(),
              v.description('The symbol that identifies the trading product.'),
            ),
            type: v.pipe(v.string(), v.description('The instrument type of the contract (CASH).')),
          }),
        ),
      ),
    )
    .output(
      v.array(
        v.partial(
          v.object({
            Bid: v.partial(v.object({ market: v.number(), price: v.number(), size: v.number() })),
            Closing: v.partial(v.object({ price: v.number() })),
            Complete: v.boolean(),
            Conid: v.string(),
            Offer: v.partial(v.object({ market: v.number(), price: v.number(), size: v.number() })),
            Temporality: v.pipe(
              v.union([v.literal(0), v.literal(1)]),
              v.description('0 = Real time data\n1 = Delayed data\n'),
            ),
            Trade: v.partial(
              v.object({
                market: v.number(),
                price: v.number(),
                size: v.number(),
                time: v.number(),
              }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
