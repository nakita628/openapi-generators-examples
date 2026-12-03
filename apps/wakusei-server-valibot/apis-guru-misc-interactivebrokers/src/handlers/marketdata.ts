import { os } from '@orpc/server'
import * as v from 'valibot'

export const getMarketdataExchangeComponents = os
  .route({
    method: 'GET',
    path: '/marketdata/exchange_components',
    tags: ['Market Data'],
    summary: 'Exchange Components',
    description:
      "This endpoint provides a bit mapping for the bid/ask/last 'market' values in the snapshot response. ",
    successDescription: 'Exchange Components',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMarketdataSnapshot = os
  .route({
    method: 'GET',
    path: '/marketdata/snapshot',
    tags: ['Market Data'],
    summary: 'Market Data Snapshot',
    description:
      "This endpoint allows the consumer to request a market data snapshot for one or more trading products. \nConsumers need to provide unique identifiers (conids) for the products in the IB product database (retrievable using the /secdef endpoint). The 'market' values are integers whose bits indicate the exchange(s) making up the quote. \n\nThe mapping of bit to exchange is obtained from the marketdata/exchange_component endpoint. For example, if a bid has a 'market' value of 5 and the exchange_component result has the map \n0 => NYSE, 1 => ISLAND, 2 => ARCA then the exchanges contributing to the bid size are NYSE and ARCA. \n\nSimilarly, if market=2, then only ISLAND is contributing.\n",
    successDescription: 'Financial Instrument Definition',
  })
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
            v.object({ market: v.number(), price: v.number(), size: v.number(), time: v.number() }),
          ),
        }),
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
