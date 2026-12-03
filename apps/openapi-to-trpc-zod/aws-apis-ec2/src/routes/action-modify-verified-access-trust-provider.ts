import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyVerifiedAccessTrustProviderRouter = t.router({
  getActionModifyVerifiedAccessTrustProvider: t.procedure
    .input(
      z.object({
        VerifiedAccessTrustProviderId: z.string(),
        OidcOptions: z
          .object({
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
          .meta({
            description:
              'OpenID Connect options for an <code>oidc</code>-type, user-identity based trust provider.',
          })
          .exactOptional(),
        Description: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        ClientToken: z.string().exactOptional(),
        Action: z.literal('ModifyVerifiedAccessTrustProvider'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVerifiedAccessTrustProvider: t.procedure
    .input(
      z.object({
        Action: z.literal('ModifyVerifiedAccessTrustProvider'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
