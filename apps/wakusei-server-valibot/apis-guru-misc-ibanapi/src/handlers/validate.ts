import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ iban: v.string() }))
  .output(IBANResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
