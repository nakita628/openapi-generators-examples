import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      FleetArn: z.string().min(20).max(2048).meta({ description: 'The ARN of the fleet.' }),
      IdentityProviderType: z
        .literal('SAML')
        .meta({ description: 'The type of identity provider.' }),
      IdentityProviderSamlMetadata: z
        .string()
        .min(1)
        .max(204800)
        .meta({
          description:
            'The SAML metadata document provided by the customer’s identity provider. The existing IdentityProviderSamlMetadata is unset if null is passed.',
        })
        .exactOptional(),
    }),
  )
  .output(UpdateIdentityProviderConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
