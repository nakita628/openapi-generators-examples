import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { BalanceResponseSchema, IBANResultBasicSchema, IBANResultSchema } from './components'

export const contract = {
  getBalance: oc
    .route({
      method: 'GET',
      path: '/balance',
      tags: ['IBANAPI'],
      summary: 'Get Account Balance',
      description: 'Returns the account balance and expiry',
      successDescription: 'SUCCESS',
    })
    .output(BalanceResponseSchema),
  getValidate: oc
    .route({
      method: 'GET',
      path: '/validate',
      tags: ['IBANAPI'],
      summary: 'Validate IBAN',
      description: 'Returns the validation results',
      successDescription: 'Valid IBAN response',
    })
    .input(v.object({ iban: v.string() }))
    .output(IBANResultSchema),
  getValidateBasic: oc
    .route({
      method: 'GET',
      path: '/validate-basic',
      tags: ['IBANAPI'],
      summary: 'Validate IBAN Basic',
      description: 'Returns the basic validation results',
      successDescription: 'Valid IBAN response',
    })
    .input(v.object({ iban: v.string() }))
    .output(IBANResultBasicSchema),
}
