import { os } from '@orpc/server'
import { type } from 'arktype'
import { CountryDefinitionSchema, MetaSchema } from '../components'

export const getCountries = os
  .route({
    method: 'GET',
    path: '/countries',
    tags: ['Countries'],
    summary: 'List Paddle countries',
    description:
      'Returns a list of countries known to the Paddle platform, including the currency used for\nautomatic price conversion and whether Paddle supports sales to customers there.\n\nThe response is not paginated.',
    successDescription: 'The request has succeeded.',
  })
  .output(type({ data: type(CountryDefinitionSchema).array(), meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
