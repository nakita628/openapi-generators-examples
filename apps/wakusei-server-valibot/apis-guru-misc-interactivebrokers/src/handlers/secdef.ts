import { os } from '@orpc/server'
import * as v from 'valibot'

export const getSecdef = os
  .route({
    method: 'GET',
    path: '/secdef',
    tags: ['Financial Instrument Definitions'],
    summary: 'Get security definition',
    description:
      'Fields that compose security definition. Allowed combinations,\n(1) type and symbol and currency, or\n(2) type, symbol, exchange, and currency, or\n(3) conid\n',
    successDescription: 'Financial Instrument Definition',
  })
  .input(
    v.partial(
      v.object({
        conid: v.pipe(
          v.number(),
          v.description(
            'The internal IB identifier for the trading product specified as an integer.',
          ),
        ),
        currency: v.pipe(v.string(), v.description('The currency in which the given pair trades.')),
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
  )
  .output(
    v.array(
      v.partial(
        v.object({
          CompanyName: v.string(),
          ContractId: v.number(),
          Currency: v.string(),
          Exchange: v.string(),
          SecurityType: v.string(),
          Ticker: v.string(),
        }),
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
