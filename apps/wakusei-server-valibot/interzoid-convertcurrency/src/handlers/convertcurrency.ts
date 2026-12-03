import { os } from '@orpc/server'
import * as v from 'valibot'

export const getConvertcurrency = os
  .route({
    method: 'GET',
    path: '/convertcurrency',
    tags: ['Live Currency Rate Conversion'],
    summary: 'Converts amount in one currency to that of another',
    description:
      'Provide an amount in one currency (EUR, GBP, CNY, JPY, AUD, etc.), and also a second currency to convert it to. The API will return the result using current foreign exchange rates. See the API home page for a list of all supported currencies.',
    successDescription: 'Currency rate data to one US DOllar',
  })
  .input(v.object({ license: v.string(), from: v.string(), to: v.string(), amount: v.string() }))
  .output(
    v.partial(
      v.object({
        Code: v.string(),
        Converted: v.string(),
        Credits: v.string(),
        Currency: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
