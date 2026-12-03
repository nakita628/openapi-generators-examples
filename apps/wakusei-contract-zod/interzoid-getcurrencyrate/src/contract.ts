import { oc } from '@orpc/contract'
import * as z from 'zod'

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
    .input(z.object({ license: z.string(), symbol: z.string() }))
    .output(
      z.object({
        Code: z.string().exactOptional(),
        Country: z.string().exactOptional(),
        Credits: z.string().exactOptional(),
        Name: z.string().exactOptional(),
        Rate: z.string().exactOptional(),
        Symbol: z.string().exactOptional(),
      }),
    ),
}
