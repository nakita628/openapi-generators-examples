import { os } from '@orpc/server'
import { CalculateTaxRequestSchema, CalculateTaxResponseSchema } from '../components'

export const postCalculateTax = os
  .route({
    method: 'POST',
    path: '/calculateTax',
    tags: ['Utility'],
    summary: 'Calculate the tax for a transaction.',
    description:
      'Calculates the applicable tax, for example the India Liberalised Remittance Scheme Tax Collected at Source, based on the taxable amount and the tax calculation context. The response returns the canonical calculation and an opaque token that you submit in /payments. Use taxCalculation.totalAmount as the amount in /payments.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(CalculateTaxRequestSchema)
  .output(CalculateTaxResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
