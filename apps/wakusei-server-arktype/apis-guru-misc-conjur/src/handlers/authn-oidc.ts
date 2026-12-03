import { os } from '@orpc/server'
import { type } from 'arktype'
import { AccountNameSchema } from '../components'

export const postAuthnOidcServiceIdAccountAuthenticate = os
  .route({
    method: 'POST',
    path: '/authn-oidc/{service_id}/{account}/authenticate',
    tags: ['authentication'],
    summary:
      'Gets a short-lived access token for applications using OpenID\nConnect (OIDC) to access the Conjur API.\n',
    description:
      'Use the OIDC Authenticator to leverage the identity layer\nprovided by OIDC to authenticate with Conjur.\n\nFor more information see [the documentation](https://docs.conjur.org/Latest/en/Content/OIDC/OIDC.htm).\n',
  })
  .input(type({ service_id: type('string'), account: AccountNameSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
