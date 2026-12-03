import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyVerifiedAccessTrustProviderRouter = t.router({
  getActionModifyVerifiedAccessTrustProvider: t.procedure
    .input(
      v.object({
        VerifiedAccessTrustProviderId: v.string(),
        OidcOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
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
            v.description(
              'OpenID Connect options for an <code>oidc</code>-type, user-identity based trust provider.',
            ),
          ),
        ),
        Description: v.optional(v.string()),
        DryRun: v.optional(v.boolean()),
        ClientToken: v.optional(v.string()),
        Action: v.literal('ModifyVerifiedAccessTrustProvider'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVerifiedAccessTrustProvider: t.procedure
    .input(
      v.object({
        Action: v.literal('ModifyVerifiedAccessTrustProvider'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
