import { os } from '@orpc/server'
import * as z from 'zod'
import {
  APIKeyIntegrationConfigsSchema,
  AttachedIntegrationToSourceSchema,
  BasicAuthIntegrationConfigsSchema,
  DeletedIntegrationSchema,
  DetachedIntegrationFromSourceSchema,
  HMACIntegrationConfigsSchema,
  HandledAPIKeyIntegrationConfigsSchema,
  HandledHMACConfigsSchema,
  IntegrationFeatureSchema,
  IntegrationPaginatedResultSchema,
  IntegrationProviderSchema,
  IntegrationSchema,
  ShopifyIntegrationConfigsSchema,
  VercelLogDrainsIntegrationConfigsSchema,
} from '../components'

export const getIntegrations = os
  .route({
    method: 'GET',
    path: '/integrations',
    tags: ['Integrations'],
    summary: 'Get integrations',
    successDescription: 'List of integrations',
  })
  .input(
    z.object({
      label: z.string().meta({ description: 'The integration label' }).exactOptional(),
      provider: IntegrationProviderSchema.exactOptional(),
    }),
  )
  .output(IntegrationPaginatedResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIntegrations = os
  .route({
    method: 'POST',
    path: '/integrations',
    tags: ['Integrations'],
    summary: 'Create an integration',
    successDescription: 'A single integration',
  })
  .input(
    z.strictObject({
      label: z.string().meta({ description: 'Label of the integration' }).exactOptional(),
      configs: z
        .union([
          HMACIntegrationConfigsSchema,
          APIKeyIntegrationConfigsSchema,
          HandledAPIKeyIntegrationConfigsSchema,
          HandledHMACConfigsSchema,
          BasicAuthIntegrationConfigsSchema,
          ShopifyIntegrationConfigsSchema,
          VercelLogDrainsIntegrationConfigsSchema,
          z.strictObject({}),
        ])
        .meta({
          description:
            'Decrypted Key/Value object of the associated configuration for that provider',
        })
        .exactOptional(),
      provider: IntegrationProviderSchema.exactOptional(),
      features: z
        .array(IntegrationFeatureSchema)
        .meta({ description: 'List of features to enable (see features list above)' })
        .exactOptional(),
    }),
  )
  .output(IntegrationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIntegrationsId = os
  .route({
    method: 'GET',
    path: '/integrations/{id}',
    tags: ['Integrations'],
    summary: 'Get an integration',
    successDescription: 'A single integration',
  })
  .input(z.object({ id: z.string().meta({ description: 'Integration ID' }) }))
  .output(IntegrationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIntegrationsId = os
  .route({
    method: 'PUT',
    path: '/integrations/{id}',
    tags: ['Integrations'],
    summary: 'Update an integration',
    successDescription: 'A single integration',
  })
  .input(
    z.object({
      id: z.string().meta({ description: 'Integration ID' }),
      label: z.string().meta({ description: 'Label of the integration' }).exactOptional(),
      configs: z
        .union([
          HMACIntegrationConfigsSchema,
          APIKeyIntegrationConfigsSchema,
          HandledAPIKeyIntegrationConfigsSchema,
          HandledHMACConfigsSchema,
          BasicAuthIntegrationConfigsSchema,
          ShopifyIntegrationConfigsSchema,
          VercelLogDrainsIntegrationConfigsSchema,
          z.strictObject({}),
        ])
        .meta({
          description:
            'Decrypted Key/Value object of the associated configuration for that provider',
        })
        .exactOptional(),
      provider: IntegrationProviderSchema.exactOptional(),
      features: z
        .array(IntegrationFeatureSchema)
        .meta({ description: 'List of features to enable (see features list above)' })
        .exactOptional(),
    }),
  )
  .output(IntegrationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIntegrationsId = os
  .route({
    method: 'DELETE',
    path: '/integrations/{id}',
    tags: ['Integrations'],
    summary: 'Delete an integration',
    successDescription: 'An object with deleted integration id',
  })
  .input(z.object({ id: z.string().meta({ description: 'Integration ID' }) }))
  .output(DeletedIntegrationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIntegrationsIdAttachSourceId = os
  .route({
    method: 'PUT',
    path: '/integrations/{id}/attach/{source_id}',
    tags: ['Integrations'],
    summary: 'Attach an integration to a source',
    successDescription: 'Attach operation success status',
  })
  .input(
    z.object({
      id: z.string().meta({ description: 'Integration ID' }),
      source_id: z.string().meta({ description: 'Source ID' }),
    }),
  )
  .output(AttachedIntegrationToSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIntegrationsIdDetachSourceId = os
  .route({
    method: 'PUT',
    path: '/integrations/{id}/detach/{source_id}',
    tags: ['Integrations'],
    summary: 'Detach an integration from a source',
    successDescription: 'Detach operation success status',
  })
  .input(
    z.object({
      id: z.string().meta({ description: 'Integration ID' }),
      source_id: z.string().meta({ description: 'Source ID' }),
    }),
  )
  .output(DetachedIntegrationFromSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
