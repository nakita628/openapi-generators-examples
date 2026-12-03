import { os } from '@orpc/server'
import * as z from 'zod'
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
      DryRun: z.stringbool().exactOptional(),
      ClientToken: z.string().exactOptional(),
      Action: z.literal('ModifyVerifiedAccessTrustProvider'),
      Version: z.literal('2016-11-15'),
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
    z.object({
      Action: z.literal('ModifyVerifiedAccessTrustProvider'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
