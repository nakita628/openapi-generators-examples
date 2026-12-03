import { os } from '@orpc/server'
import * as v from 'valibot'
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
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      ClientToken: v.optional(v.string()),
      Action: v.literal('ModifyVerifiedAccessTrustProvider'),
      Version: v.literal('2016-11-15'),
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
    v.object({
      Action: v.literal('ModifyVerifiedAccessTrustProvider'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
