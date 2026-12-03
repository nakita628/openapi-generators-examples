import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  getGetcurrencyrate: oc
    .route({
      method: 'GET',
      path: '/getcurrencyrate',
      tags: ['Currency Rates'],
      summary: 'Gets a foreign currency rate for one US Dollar',
      description:
        'Use a currency symbol (EUR, GBP, CNY, JPY, AUD, etc.) to obtain a live currency foreign exchange rate for one US Dollar. See the API home page for list of all supported currencies.',
      successDescription: 'Currency rate data to one US Dollar',
    })
    .input(v.object({ license: v.string(), symbol: v.string() }))
    .output(
      v.partial(
        v.object({
          Code: v.string(),
          Country: v.string(),
          Credits: v.string(),
          Name: v.string(),
          Rate: v.string(),
          Symbol: v.string(),
        }),
      ),
    ),
}
