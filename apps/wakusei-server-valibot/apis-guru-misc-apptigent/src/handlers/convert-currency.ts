import { os } from '@orpc/server'
import { InputCurrencyConversionSchema, OutputNumberSchema } from '../components'

export const postConvertCurrency = os
  .route({
    method: 'POST',
    path: '/ConvertCurrency',
    tags: ['Finance'],
    summary: 'Currency - Convert currency',
    description: 'Calculate monetary value in a different currency',
  })
  .input(InputCurrencyConversionSchema)
  .output(OutputNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
