import { os } from '@orpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

export const getActionModifyVerifiedAccessTrustProvider = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyVerifiedAccessTrustProvider',
    description:
      'Modifies the configuration of the specified Amazon Web Services Verified Access trust provider.',
    successDescription: 'Success',
  })
  .input(
    type({
      VerifiedAccessTrustProviderId: type('string'),
      'OidcOptions?': type({
        'Scope?': type(StringSchema).and(
          type('unknown').describe(
            "OpenID Connect (OIDC) scopes are used by an application during authentication to authorize access to a user's details. Each scope returns a specific set of user attributes.",
          ),
        ),
      }).describe(
        'OpenID Connect options for an <code>oidc</code>-type, user-identity based trust provider.',
      ),
      'Description?': type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ClientToken?': type('string'),
      Action: type("'ModifyVerifiedAccessTrustProvider'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyVerifiedAccessTrustProvider = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyVerifiedAccessTrustProvider',
    description:
      'Modifies the configuration of the specified Amazon Web Services Verified Access trust provider.',
    successDescription: 'Success',
  })
  .input(
    type({ Action: type("'ModifyVerifiedAccessTrustProvider'"), Version: type("'2016-11-15'") }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
