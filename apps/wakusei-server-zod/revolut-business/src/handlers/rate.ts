import { os } from '@orpc/server'
import * as z from 'zod'
import { CurrencySchema, ExchangeRateResponseSchema } from '../components'

export const getRate = os
  .route({
    method: 'GET',
    path: '/rate',
    tags: ['Foreign exchange'],
    summary: 'Get an exchange rate',
    description:
      'Get the sell exchange rate between two currencies.\n\nYou can check the [currencies supported in Production](https://help.revolut.com/business/help/receiving-payments/currency-exchanges/which-currencies-can-i-exchange-and-keep-in-my-account/) in the Revolut Help Centre.\nSome of these currencies might not be available in Sandbox.\n\nFor more information, see the guides: [Exchange money](https://developer.revolut.com/docs/guides/manage-accounts/exchange-money).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Foreign exchange** | Exchange | Read | `exchange:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
    successDescription: 'The exchange rate information',
  })
  .input(
    z.object({
      from: CurrencySchema,
      amount: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(1)
        .exactOptional(),
      to: CurrencySchema,
    }),
  )
  .output(ExchangeRateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
