import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      label: v.optional(v.pipe(v.string(), v.description('The integration label'))),
      provider: v.optional(IntegrationProviderSchema),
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
    v.partial(
      v.strictObject({
        label: v.pipe(v.string(), v.description('Label of the integration')),
        configs: v.pipe(
          v.union([
            HMACIntegrationConfigsSchema,
            APIKeyIntegrationConfigsSchema,
            HandledAPIKeyIntegrationConfigsSchema,
            HandledHMACConfigsSchema,
            BasicAuthIntegrationConfigsSchema,
            ShopifyIntegrationConfigsSchema,
            VercelLogDrainsIntegrationConfigsSchema,
            v.partial(v.strictObject({})),
          ]),
          v.description(
            'Decrypted Key/Value object of the associated configuration for that provider',
          ),
        ),
        provider: IntegrationProviderSchema,
        features: v.pipe(
          v.array(IntegrationFeatureSchema),
          v.description('List of features to enable (see features list above)'),
        ),
      }),
    ),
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
  .input(v.object({ id: v.pipe(v.string(), v.description('Integration ID')) }))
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
    v.object({
      id: v.pipe(v.string(), v.description('Integration ID')),
      label: v.optional(v.pipe(v.string(), v.description('Label of the integration'))),
      configs: v.optional(
        v.pipe(
          v.union([
            HMACIntegrationConfigsSchema,
            APIKeyIntegrationConfigsSchema,
            HandledAPIKeyIntegrationConfigsSchema,
            HandledHMACConfigsSchema,
            BasicAuthIntegrationConfigsSchema,
            ShopifyIntegrationConfigsSchema,
            VercelLogDrainsIntegrationConfigsSchema,
            v.partial(v.strictObject({})),
          ]),
          v.description(
            'Decrypted Key/Value object of the associated configuration for that provider',
          ),
        ),
      ),
      provider: v.optional(IntegrationProviderSchema),
      features: v.optional(
        v.pipe(
          v.array(IntegrationFeatureSchema),
          v.description('List of features to enable (see features list above)'),
        ),
      ),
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
  .input(v.object({ id: v.pipe(v.string(), v.description('Integration ID')) }))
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
    v.object({
      id: v.pipe(v.string(), v.description('Integration ID')),
      source_id: v.pipe(v.string(), v.description('Source ID')),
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
    v.object({
      id: v.pipe(v.string(), v.description('Integration ID')),
      source_id: v.pipe(v.string(), v.description('Source ID')),
    }),
  )
  .output(DetachedIntegrationFromSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
