import { os } from '@orpc/server'
import { InputCurrencyFormatSchema, OutputStringSchema } from '../components'

export const postFormatCurrency = os
  .route({
    method: 'POST',
    path: '/FormatCurrency',
    tags: ['Finance'],
    summary: 'Currency - Format currency',
    description: 'Apply currency symbol to a numeric value',
  })
  .input(InputCurrencyFormatSchema)
  .output(OutputStringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
