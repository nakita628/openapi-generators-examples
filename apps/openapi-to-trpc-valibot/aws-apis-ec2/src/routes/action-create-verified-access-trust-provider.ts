import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateVerifiedAccessTrustProviderRouter = t.router({
  getActionCreateVerifiedAccessTrustProvider: t.procedure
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
        TagSpecification: v.optional(v.array(v.intersect([TagSpecificationSchema, v.any()]))),
        ClientToken: v.optional(v.string()),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('CreateVerifiedAccessTrustProvider'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateVerifiedAccessTrustProvider: t.procedure
    .input(
      v.object({
        Action: v.literal('CreateVerifiedAccessTrustProvider'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
