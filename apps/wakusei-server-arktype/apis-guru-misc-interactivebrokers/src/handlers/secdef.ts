import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      'conid?': type('number').describe(
        'The internal IB identifier for the trading product specified as an integer.',
      ),
      'currency?': type('string').describe('The currency in which the given pair trades.'),
      'exchange?': type('string').describe(
        'The exchange on which the trading product is listed (required for type=STK).',
      ),
      'symbol?': type('string').describe('The symbol that identifies the trading product.'),
      'type?': type('string').describe('The instrument type of the contract (CASH).'),
    }),
  )
  .output(
    type(
      type({
        'CompanyName?': 'string',
        'ContractId?': 'number',
        'Currency?': 'string',
        'Exchange?': 'string',
        'SecurityType?': 'string',
        'Ticker?': 'string',
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
