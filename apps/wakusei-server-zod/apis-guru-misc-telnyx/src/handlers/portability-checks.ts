import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      phone_numbers: z
        .array(z.string())
        .meta({
          description: 'The list of +E.164 formatted phone numbers to check for portability',
          examples: [['+13035550000', '+13035550001', '+13035550002']],
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(PortabilityCheckDetailsSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
