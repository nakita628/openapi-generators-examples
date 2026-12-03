import { os } from '@orpc/server'
import * as v from 'valibot'

export const getPatientUserIdBasic = os
  .route({
    method: 'GET',
    path: '/patient/{userId}/basic',
    tags: ['patient-controller'],
    summary: 'Get Basic Patient Information',
    description:
      'Given a User ID, get basic patient information for a user from clinical data stored in FHIR',
  })
  .input(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
