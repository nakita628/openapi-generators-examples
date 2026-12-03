import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      TrustProviderType: v.picklist(['user', 'device']),
      UserTrustProviderType: v.optional(v.picklist(['iam-identity-center', 'oidc'])),
      DeviceTrustProviderType: v.optional(v.picklist(['jamf', 'crowdstrike'])),
      OidcOptions: v.optional(
        v.pipe(
          v.partial(
            v.object({
              Issuer: v.intersect([
                StringSchema,
                v.pipe(v.any(), v.description('The OIDC issuer.')),
              ]),
              AuthorizationEndpoint: v.intersect([
                StringSchema,
                v.pipe(v.any(), v.description('The OIDC authorization endpoint.')),
              ]),
              TokenEndpoint: v.intersect([
                StringSchema,
                v.pipe(v.any(), v.description('The OIDC token endpoint.')),
              ]),
              UserInfoEndpoint: v.intersect([
                StringSchema,
                v.pipe(v.any(), v.description('The OIDC user info endpoint.')),
              ]),
              ClientId: v.intersect([
                StringSchema,
                v.pipe(v.any(), v.description('The client identifier.')),
              ]),
              ClientSecret: v.intersect([
                StringSchema,
                v.pipe(v.any(), v.description('The client secret.')),
              ]),
              Scope: v.intersect([
                StringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "OpenID Connect (OIDC) scopes are used by an application during authentication to authorize access to a user's details. Each scope returns a specific set of user attributes.",
                  ),
                ),
              ]),
            }),
          ),
          v.description('Options for an OIDC-based, user-identity type trust provider.'),
        ),
      ),
      DeviceOptions: v.optional(
        v.pipe(
          v.partial(
            v.object({
              TenantId: v.intersect([
                StringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The ID of the tenant application with the device-identity provider.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Options for a device-identity type trust provider.'),
        ),
      ),
      PolicyReferenceName: v.string(),
      Description: v.optional(v.string()),
      TagSpecification: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([TagSpecificationSchema, v.any()])),
        ),
      ),
      ClientToken: v.optional(v.string()),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('CreateVerifiedAccessTrustProvider'),
      Version: v.literal('2016-11-15'),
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
    v.object({
      Action: v.literal('CreateVerifiedAccessTrustProvider'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
