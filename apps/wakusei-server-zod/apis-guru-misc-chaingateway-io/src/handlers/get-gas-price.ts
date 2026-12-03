import { os } from '@orpc/server'
import { GetGasPriceSchema } from '../components'

export const postGetGasPrice = os
  .route({
    method: 'POST',
    path: '/getGasPrice',
    tags: ['Info Requests'],
    summary: 'getGasPrice',
    description: 'Returns the current gas price in GWEI.',
  })
  .output(GetGasPriceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
