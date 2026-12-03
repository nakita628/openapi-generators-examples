import { os } from '@orpc/server'
import { type } from 'arktype'

export const getGetcurrencyrate = os
  .route({
    method: 'GET',
    path: '/getcurrencyrate',
    tags: ['Currency Rates'],
    summary: 'Gets a foreign currency rate for one US Dollar',
    description:
      'Use a currency symbol (EUR, GBP, CNY, JPY, AUD, etc.) to obtain a live currency foreign exchange rate for one US Dollar. See the API home page for list of all supported currencies.',
    successDescription: 'Currency rate data to one US Dollar',
  })
  .input(type({ license: type('string'), symbol: type('string') }))
  .output(
    type({
      'Code?': 'string',
      'Country?': 'string',
      'Credits?': 'string',
      'Name?': 'string',
      'Rate?': 'string',
      'Symbol?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
