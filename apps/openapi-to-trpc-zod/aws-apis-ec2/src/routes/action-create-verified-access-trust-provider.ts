import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateVerifiedAccessTrustProviderRouter = t.router({
  getActionCreateVerifiedAccessTrustProvider: t.procedure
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
        TagSpecification: z.array(z.intersection(TagSpecificationSchema, z.any())).exactOptional(),
        ClientToken: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('CreateVerifiedAccessTrustProvider'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateVerifiedAccessTrustProvider: t.procedure
    .input(
      z.object({
        Action: z.literal('CreateVerifiedAccessTrustProvider'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
