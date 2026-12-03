import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ iban: v.string() }))
  .output(IBANResultBasicSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
