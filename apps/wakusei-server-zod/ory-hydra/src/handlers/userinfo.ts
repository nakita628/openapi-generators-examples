import { os } from '@orpc/server'
import { OidcUserInfoSchema } from '../components'

export const getUserinfo = os
  .route({
    method: 'GET',
    path: '/userinfo',
    tags: ['oidc'],
    summary: 'OpenID Connect Userinfo',
    description:
      "This endpoint returns the payload of the ID Token, including `session.id_token` values, of\nthe provided OAuth 2.0 Access Token's consent request.\n\nIn the case of authentication error, a WWW-Authenticate header might be set in the response\nwith more information about the error. See [the spec](https://datatracker.ietf.org/doc/html/rfc6750#section-3)\nfor more details about header format.",
    successDescription: 'oidcUserInfo',
  })
  .output(OidcUserInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
