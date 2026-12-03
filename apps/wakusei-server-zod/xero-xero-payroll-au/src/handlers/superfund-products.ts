import { os } from '@orpc/server'
import * as z from 'zod'
import { SuperFundProductsSchema } from '../components'

export const getSuperfundProducts = os
  .route({
    method: 'GET',
    path: '/SuperfundProducts',
    tags: ['PayrollAu'],
    summary: 'Retrieves superfund products',
    successDescription: 'search results matching criteria',
  })
  .input(z.object({ ABN: z.string().exactOptional(), USI: z.string().exactOptional() }))
  .output(SuperFundProductsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
