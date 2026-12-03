import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      TrustProviderType: z.enum(['user', 'device']),
      UserTrustProviderType: z.enum(['iam-identity-center', 'oidc']).exactOptional(),
      DeviceTrustProviderType: z.enum(['jamf', 'crowdstrike']).exactOptional(),
      OidcOptions: z
        .object({
          Issuer: z
            .intersection(StringSchema, z.any().meta({ description: 'The OIDC issuer.' }))
            .exactOptional(),
          AuthorizationEndpoint: z
            .intersection(
              StringSchema,
              z.any().meta({ description: 'The OIDC authorization endpoint.' }),
            )
            .exactOptional(),
          TokenEndpoint: z
            .intersection(StringSchema, z.any().meta({ description: 'The OIDC token endpoint.' }))
            .exactOptional(),
          UserInfoEndpoint: z
            .intersection(
              StringSchema,
              z.any().meta({ description: 'The OIDC user info endpoint.' }),
            )
            .exactOptional(),
          ClientId: z
            .intersection(StringSchema, z.any().meta({ description: 'The client identifier.' }))
            .exactOptional(),
          ClientSecret: z
            .intersection(StringSchema, z.any().meta({ description: 'The client secret.' }))
            .exactOptional(),
          Scope: z
            .intersection(
              StringSchema,
              z
                .any()
                .meta({
                  description:
                    "OpenID Connect (OIDC) scopes are used by an application during authentication to authorize access to a user's details. Each scope returns a specific set of user attributes.",
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Options for an OIDC-based, user-identity type trust provider.' })
        .exactOptional(),
      DeviceOptions: z
        .object({
          TenantId: z
            .intersection(
              StringSchema,
              z
                .any()
                .meta({
                  description:
                    'The ID of the tenant application with the device-identity provider.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Options for a device-identity type trust provider.' })
        .exactOptional(),
      PolicyReferenceName: z.string(),
      Description: z.string().exactOptional(),
      TagSpecification: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TagSpecificationSchema, z.any())),
        )
        .exactOptional(),
      ClientToken: z.string().exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('CreateVerifiedAccessTrustProvider'),
      Version: z.literal('2016-11-15'),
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
    z.object({
      Action: z.literal('CreateVerifiedAccessTrustProvider'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
