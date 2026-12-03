import { os } from '@orpc/server'
import * as v from 'valibot'
import { SuperFundProductsSchema } from '../components'

export const getSuperfundProducts = os
  .route({
    method: 'GET',
    path: '/SuperfundProducts',
    tags: ['PayrollAu'],
    summary: 'Retrieves superfund products',
    successDescription: 'search results matching criteria',
  })
  .input(v.object({ ABN: v.optional(v.string()), USI: v.optional(v.string()) }))
  .output(SuperFundProductsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
