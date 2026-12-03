import { os } from '@orpc/server'
import * as v from 'valibot'
import { ConversationRateSchema, CurrencySchema } from '../components'

export const getCurrencies = os
  .route({
    method: 'GET',
    path: '/currencies',
    tags: ['Currency'],
    summary: 'Get currencies exchange rate.',
    description: 'Return with the exchange value of given currencies.',
    successDescription: 'Currencies exchange rate returned.',
  })
  .input(v.object({ from: CurrencySchema, to: CurrencySchema }))
  .output(ConversationRateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
