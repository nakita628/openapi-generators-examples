import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { UpdateIdentityProviderConfigurationResponseSchema } from '../components'

const t = initTRPC.create()

export const updateIdentityProviderConfigurationRouter = t.router({
  postUpdateIdentityProviderConfiguration: t.procedure
    .input(
      v.object({
        FleetArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description('The ARN of the fleet.'),
        ),
        IdentityProviderType: v.pipe(
          v.literal('SAML'),
          v.description('The type of identity provider.'),
        ),
        IdentityProviderSamlMetadata: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(204800)),
            v.description(
              'The SAML metadata document provided by the customer’s identity provider. The existing IdentityProviderSamlMetadata is unset if null is passed.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateIdentityProviderConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
