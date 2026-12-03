import { os } from '@orpc/server'
import { type } from 'arktype'
import { IBANResultSchema } from '../components'

export const getValidate = os
  .route({
    method: 'GET',
    path: '/validate',
    tags: ['IBANAPI'],
    summary: 'Validate IBAN',
    description: 'Returns the validation results',
    successDescription: 'Valid IBAN response',
  })
  .input(type({ iban: type('string') }))
  .output(IBANResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
