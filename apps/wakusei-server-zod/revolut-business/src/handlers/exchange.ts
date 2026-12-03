import { os } from '@orpc/server'
import { ExchangeRequestSchema, ExchangeResponseSchema } from '../components'

export const postExchange = os
  .route({
    method: 'POST',
    path: '/exchange',
    tags: ['Foreign exchange'],
    summary: 'Exchange money',
    description:
      'Exchange money using one of these methods: \n\n- **Sell currency**: You know the amount of currency to sell. \n  For example, you want to exchange 135.5 USD to some EUR. \n\n  Specify the amount in the `from` object.\n- **Buy currency**: You know the amount of currency to buy. \n  For example, you want to exchange some USD to 200 EUR. \n\n  Specify the amount in the `to` object.\n\n:::note\nYou must specify the `amount` field only once, either in the `from` object or in the `to` object.\n:::\n\nYou can check the [currencies supported in Production](https://help.revolut.com/business/help/receiving-payments/currency-exchanges/which-currencies-can-i-exchange-and-keep-in-my-account/) in the Revolut Help Centre.\nSome of these currencies might not be available in Sandbox.\n\nFor more information, see the guides: [Exchange money](https://developer.revolut.com/docs/guides/manage-accounts/exchange-money).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Foreign exchange** | Exchange | Write | `exchange:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
    successDescription: 'Exchange operation details',
  })
  .input(ExchangeRequestSchema)
  .output(ExchangeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
