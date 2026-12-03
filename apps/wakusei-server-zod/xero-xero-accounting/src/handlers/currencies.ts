import { os } from '@orpc/server'
import * as z from 'zod'
import { CurrenciesSchema, CurrencySchema } from '../components'

export const getCurrencies = os
  .route({
    method: 'GET',
    path: '/Currencies',
    tags: ['Accounting'],
    summary: 'Retrieves currencies for your Xero organisation',
    successDescription: 'Success - return response of type Currencies array with all Currencies',
  })
  .input(z.object({ where: z.string().exactOptional(), order: z.string().exactOptional() }))
  .output(CurrenciesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCurrencies = os
  .route({
    method: 'PUT',
    path: '/Currencies',
    tags: ['Accounting'],
    summary: 'Create a new currency for a Xero organisation',
    successDescription:
      'Unsupported - return response incorrect exception, API is not able to create new Currency',
  })
  .input(CurrencySchema)
  .output(CurrenciesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
