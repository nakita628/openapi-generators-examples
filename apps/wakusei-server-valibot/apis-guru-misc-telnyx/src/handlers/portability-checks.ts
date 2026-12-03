import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        phone_numbers: v.pipe(
          v.array(v.string()),
          v.description('The list of +E.164 formatted phone numbers to check for portability'),
          v.metadata({ examples: [['+13035550000', '+13035550001', '+13035550002']] }),
        ),
      }),
    ),
  )
  .output(v.partial(v.object({ data: v.array(PortabilityCheckDetailsSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
