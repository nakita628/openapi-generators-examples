import { os } from '@orpc/server'
import * as v from 'valibot'
import { UpdateIdentityProviderConfigurationResponseSchema } from '../components'

export const postUpdateIdentityProviderConfiguration = os
  .route({
    method: 'POST',
    path: '/updateIdentityProviderConfiguration',
    description: 'Updates the identity provider configuration for the fleet.',
    deprecated: true,
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
