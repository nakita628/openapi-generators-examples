import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      userId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
