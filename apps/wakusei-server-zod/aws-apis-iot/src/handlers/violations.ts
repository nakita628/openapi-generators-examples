import { os } from '@orpc/server'
import * as z from 'zod'
import { PutVerificationStateOnViolationResponseSchema } from '../components'

export const postViolationsVerificationStateViolationId = os
  .route({
    method: 'POST',
    path: '/violations/verification-state/{violationId}',
    description:
      'Set a verification state and provide a description of that verification state on a violation (detect alarm).',
    successDescription: 'Success',
  })
  .input(
    z.object({
      violationId: z
        .string()
        .regex(/[a-zA-Z0-9\-]+/)
        .min(1)
        .max(128),
      verificationState: z
        .enum(['FALSE_POSITIVE', 'BENIGN_POSITIVE', 'TRUE_POSITIVE', 'UNKNOWN'])
        .meta({ description: 'The verification state of the violation.' }),
      verificationStateDescription: z
        .string()
        .regex(/[^\p{Cntrl}]*/u)
        .max(1000)
        .meta({
          description: 'The description of the verification state of the violation (detect alarm).',
        })
        .exactOptional(),
    }),
  )
  .output(PutVerificationStateOnViolationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
