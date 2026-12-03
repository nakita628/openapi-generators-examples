import { os } from '@orpc/server'
import { GetTaxFormRequestSchema, GetTaxFormResponseSchema } from '../components'

export const postGetTaxForm = os
  .route({
    method: 'POST',
    path: '/getTaxForm',
    tags: ['Account holders'],
    summary: 'Get a tax form',
    description:
      'Generates a tax form for account holders operating in the US. For more information, refer to [Providing tax forms](https://docs.adyen.com/classic-platforms/tax-forms).',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(GetTaxFormRequestSchema)
  .output(GetTaxFormResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
