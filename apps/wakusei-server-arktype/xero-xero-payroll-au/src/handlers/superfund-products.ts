import { os } from '@orpc/server'
import { type } from 'arktype'
import { SuperFundProductsSchema } from '../components'

export const getSuperfundProducts = os
  .route({
    method: 'GET',
    path: '/SuperfundProducts',
    tags: ['PayrollAu'],
    summary: 'Retrieves superfund products',
    successDescription: 'search results matching criteria',
  })
  .input(type({ 'ABN?': type('string'), 'USI?': type('string') }))
  .output(SuperFundProductsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
