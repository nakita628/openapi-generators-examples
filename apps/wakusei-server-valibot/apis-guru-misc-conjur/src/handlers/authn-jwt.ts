import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ account: AccountNameSchema, service_id: v.string() }))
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
    v.object({
      account: AccountNameSchema,
      id: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Represents the user/host identity'),
        v.metadata({ examples: ['SomeUserID'] }),
      ),
      service_id: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
