import { os } from '@orpc/server'
import { type } from 'arktype'
import { CurrencyDefinitionSchema, MetaSchema } from '../components'

export const getCurrencies = os
  .route({
    method: 'GET',
    path: '/currencies',
    tags: ['Currencies'],
    summary: 'List Paddle currencies',
    description:
      'Returns a list of currencies that Paddle supports, including the number of decimal places\nused and the minimum amount that Paddle can process.\n\nThe response is not paginated.',
    successDescription: 'The request has succeeded.',
  })
  .output(type({ data: type(CurrencyDefinitionSchema).array(), meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
