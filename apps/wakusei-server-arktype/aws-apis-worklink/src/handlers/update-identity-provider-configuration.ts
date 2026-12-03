import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      FleetArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The ARN of the fleet.'),
      IdentityProviderType: type("'SAML'").describe('The type of identity provider.'),
      'IdentityProviderSamlMetadata?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow(
          (data, ctx) => [...data].length <= 204800 || ctx.mustBe('at most 204800 characters'),
        )
        .describe(
          'The SAML metadata document provided by the customer’s identity provider. The existing IdentityProviderSamlMetadata is unset if null is passed.',
        ),
    }),
  )
  .output(UpdateIdentityProviderConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
