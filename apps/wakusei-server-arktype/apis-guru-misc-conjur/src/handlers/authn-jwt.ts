import { os } from '@orpc/server'
import { type } from 'arktype'
import { AccountNameSchema } from '../components'

export const postAuthnJwtServiceIdAccountAuthenticate = os
  .route({
    method: 'POST',
    path: '/authn-jwt/{service_id}/{account}/authenticate',
    tags: ['authentication'],
    summary:
      'Gets a short-lived access token for applications using JSON Web Token (JWT)\nto access the Conjur API.\n',
    description:
      'Use the JWT Authenticator to leverage the identity layer\nprovided by JWT to authenticate with Conjur.\n',
  })
  .input(type({ account: AccountNameSchema, service_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthnJwtServiceIdAccountIdAuthenticate = os
  .route({
    method: 'POST',
    path: '/authn-jwt/{service_id}/{account}/{id}/authenticate',
    tags: ['authentication'],
    summary:
      'Gets a short-lived access token for applications using JSON Web Token (JWT)\nto access the Conjur API. Covers the case of use of optional URL parameter "ID"\n',
    description:
      'Use the JWT Authenticator to leverage the identity layer\nprovided by JWT to authenticate with Conjur.\n',
  })
  .input(
    type({
      account: AccountNameSchema,
      id: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Represents the user/host identity'),
      service_id: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
