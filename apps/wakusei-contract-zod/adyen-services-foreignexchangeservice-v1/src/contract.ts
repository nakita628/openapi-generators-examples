import { oc } from '@orpc/contract'
import { CalculateRateRequestSchema, CalculateRateResponseSchema } from './components'

export const contract = {
  postRatesCalculate: oc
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
    .output(CalculateRateResponseSchema),
}
