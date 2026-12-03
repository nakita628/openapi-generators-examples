import { os } from '@orpc/server'
import * as z from 'zod'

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
  )
  .output(
    z.array(
      z.object({
        CompanyName: z.string().exactOptional(),
        ContractId: z.number().exactOptional(),
        Currency: z.string().exactOptional(),
        Exchange: z.string().exactOptional(),
        SecurityType: z.string().exactOptional(),
        Ticker: z.string().exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
