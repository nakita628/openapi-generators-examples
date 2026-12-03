import { os } from '@orpc/server'
import { CalculateRateRequestSchema, CalculateRateResponseSchema } from '../components'

export const postRatesCalculate = os
  .route({
    method: 'POST',
    path: '/rates/calculate',
    tags: ['Rates'],
    summary: 'Calculate amount in a different currency',
    description:
      'Returns the calculated amounts and rates required to convert the currency of a transaction.',
    successDescription: 'Successful operation',
  })
  .input(CalculateRateRequestSchema)
  .output(CalculateRateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
