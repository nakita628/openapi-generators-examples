import { os } from '@orpc/server'
import { type } from 'arktype'
import { IBANResultBasicSchema } from '../components'

export const getValidateBasic = os
  .route({
    method: 'GET',
    path: '/validate-basic',
    tags: ['IBANAPI'],
    summary: 'Validate IBAN Basic',
    description: 'Returns the basic validation results',
    successDescription: 'Valid IBAN response',
  })
  .input(type({ iban: type('string') }))
  .output(IBANResultBasicSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
