import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.array(CurrencySchema))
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
  .input(v.object({ id: v.string() }))
  .output(CurrencySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
