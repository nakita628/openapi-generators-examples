import { os } from '@orpc/server'
import { type } from 'arktype'
import { CashValidationResponseSchema } from '../components'

export const getCashValidation = os
  .route({
    method: 'GET',
    path: '/CashValidation',
    tags: ['Finance'],
    summary: 'Get cash validation',
    description: 'Summarizes the total cash position for each account for an org',
    successDescription: 'Success',
  })
  .input(
    type({
      'balanceDate?': type('string'),
      'asAtSystemDate?': type('string'),
      'beginDate?': type('string'),
    }),
  )
  .output(type(CashValidationResponseSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
