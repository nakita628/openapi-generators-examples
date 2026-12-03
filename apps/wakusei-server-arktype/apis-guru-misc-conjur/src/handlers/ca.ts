import { os } from '@orpc/server'
import { type } from 'arktype'
import { AccountNameSchema } from '../components'

export const postCaAccountServiceIdSign = os
  .route({
    method: 'POST',
    path: '/ca/{account}/{service_id}/sign',
    tags: ['certificate authority'],
    summary: 'Gets a signed certificate from the configured Certificate Authority service.',
    description:
      'Gets a signed certificate from the configured Certificate Authority service.\n\nThe request must include a valid Certificate Signing Request, and a desired TTL in ISO 8601 format.\n\n*** IMPORTANT ***\nThis endpoint is part of an early implementation of support for using Conjur as a certificate\nauthority, and is currently available at the Community (or early alpha) level.\nThis endpoint is still subject to breaking changes in the future.\n',
    successStatus: 201,
    successDescription: 'The response body is the newly signed certificate',
  })
  .input(
    type({
      account: AccountNameSchema,
      service_id: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }),
  )
  .output(type({ 'certificate?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
