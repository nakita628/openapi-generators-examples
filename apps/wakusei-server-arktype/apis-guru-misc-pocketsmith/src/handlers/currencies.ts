import { os } from '@orpc/server'
import { type } from 'arktype'
import { CurrencySchema } from '../components'

export const getCurrencies = os
  .route({
    method: 'GET',
    path: '/currencies',
    tags: ['Currencies'],
    summary: 'List currencies',
    description: 'Lists currencies supported by PocketSmith.',
    successDescription: 'Success',
  })
  .output(type(CurrencySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCurrenciesId = os
  .route({
    method: 'GET',
    path: '/currencies/{id}',
    tags: ['Currencies'],
    summary: 'Get currency',
    description: 'Gets a particular currency by its ID.',
    successDescription: 'Success',
  })
  .input(type({ id: type('string') }))
  .output(CurrencySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
