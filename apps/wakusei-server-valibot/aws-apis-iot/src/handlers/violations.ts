import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      violationId: v.pipe(
        v.string(),
        v.regex(/[a-zA-Z0-9\-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      verificationState: v.pipe(
        v.picklist(['FALSE_POSITIVE', 'BENIGN_POSITIVE', 'TRUE_POSITIVE', 'UNKNOWN']),
        v.description('The verification state of the violation.'),
      ),
      verificationStateDescription: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[^\p{Cntrl}]*/u), v.maxCodePoints(1000)),
          v.description(
            'The description of the verification state of the violation (detect alarm).',
          ),
        ),
      ),
    }),
  )
  .output(PutVerificationStateOnViolationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
