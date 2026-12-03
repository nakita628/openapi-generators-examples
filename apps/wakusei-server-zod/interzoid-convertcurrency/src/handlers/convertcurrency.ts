import { os } from '@orpc/server'
import * as z from 'zod'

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
  .input(z.object({ license: z.string(), from: z.string(), to: z.string(), amount: z.string() }))
  .output(
    z.object({
      Code: z.string().exactOptional(),
      Converted: z.string().exactOptional(),
      Credits: z.string().exactOptional(),
      Currency: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
