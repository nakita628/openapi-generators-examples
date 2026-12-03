import { os } from '@orpc/server'
import { type } from 'arktype'
import { StringSchema, TagSpecificationSchema } from '../components'

export const getActionCreateVerifiedAccessTrustProvider = os
  .route({
    method: 'GET',
    path: '/#Action=CreateVerifiedAccessTrustProvider',
    description:
      'A trust provider is a third-party entity that creates, maintains, and manages identity information for users and devices. When an application request is made, the identity information sent by the trust provider will be evaluated by Amazon Web Services Verified Access, before allowing or denying the application request.',
    successDescription: 'Success',
  })
  .input(
    type({
      TrustProviderType: type("'user' | 'device'"),
      'UserTrustProviderType?': type("'iam-identity-center' | 'oidc'"),
      'DeviceTrustProviderType?': type("'jamf' | 'crowdstrike'"),
      'OidcOptions?': type({
        'Issuer?': type(StringSchema).and(type('unknown').describe('The OIDC issuer.')),
        'AuthorizationEndpoint?': type(StringSchema).and(
          type('unknown').describe('The OIDC authorization endpoint.'),
        ),
        'TokenEndpoint?': type(StringSchema).and(
          type('unknown').describe('The OIDC token endpoint.'),
        ),
        'UserInfoEndpoint?': type(StringSchema).and(
          type('unknown').describe('The OIDC user info endpoint.'),
        ),
        'ClientId?': type(StringSchema).and(type('unknown').describe('The client identifier.')),
        'ClientSecret?': type(StringSchema).and(type('unknown').describe('The client secret.')),
        'Scope?': type(StringSchema).and(
          type('unknown').describe(
            "OpenID Connect (OIDC) scopes are used by an application during authentication to authorize access to a user's details. Each scope returns a specific set of user attributes.",
          ),
        ),
      }).describe('Options for an OIDC-based, user-identity type trust provider.'),
      'DeviceOptions?': type({
        'TenantId?': type(StringSchema).and(
          type('unknown').describe(
            'The ID of the tenant application with the device-identity provider.',
          ),
        ),
      }).describe('Options for a device-identity type trust provider.'),
      PolicyReferenceName: type('string'),
      'Description?': type('string'),
      'TagSpecification?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSpecificationSchema).and('unknown')).array(),
      ),
      'ClientToken?': type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'CreateVerifiedAccessTrustProvider'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateVerifiedAccessTrustProvider = os
  .route({
    method: 'POST',
    path: '/#Action=CreateVerifiedAccessTrustProvider',
    description:
      'A trust provider is a third-party entity that creates, maintains, and manages identity information for users and devices. When an application request is made, the identity information sent by the trust provider will be evaluated by Amazon Web Services Verified Access, before allowing or denying the application request.',
    successDescription: 'Success',
  })
  .input(
    type({ Action: type("'CreateVerifiedAccessTrustProvider'"), Version: type("'2016-11-15'") }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
