import { os } from '@orpc/server'
import { type } from 'arktype'
import { PortabilityCheckDetailsSchema } from '../components'

export const postPortabilityChecks = os
  .route({
    method: 'POST',
    path: '/portability_checks',
    tags: ['Phone Number Porting'],
    summary: 'Run a portability check',
    description: 'Runs a portability check, returning the results immediately.',
    successStatus: 201,
    successDescription: 'PortabilityCheck Response',
  })
  .input(
    type({
      'phone_numbers?': type('string[]').describe(
        'The list of +E.164 formatted phone numbers to check for portability',
      ),
    }),
  )
  .output(type({ 'data?': type(PortabilityCheckDetailsSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
