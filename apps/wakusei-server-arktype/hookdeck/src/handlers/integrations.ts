import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'label?': type('string').describe('The integration label'),
      'provider?': IntegrationProviderSchema,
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
    type({
      'label?': type('string').describe('Label of the integration'),
      'configs?': type(
        type(
          type(
            type(
              type(
                type(type(HMACIntegrationConfigsSchema).or(APIKeyIntegrationConfigsSchema)).or(
                  HandledAPIKeyIntegrationConfigsSchema,
                ),
              ).or(HandledHMACConfigsSchema),
            ).or(BasicAuthIntegrationConfigsSchema),
          ).or(ShopifyIntegrationConfigsSchema),
        ).or(VercelLogDrainsIntegrationConfigsSchema),
      )
        .or(type({ '+': 'reject' }))
        .describe('Decrypted Key/Value object of the associated configuration for that provider'),
      'provider?': IntegrationProviderSchema,
      'features?': type(IntegrationFeatureSchema)
        .array()
        .describe('List of features to enable (see features list above)'),
      '+': 'reject',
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
  .input(type({ id: type('string').describe('Integration ID') }))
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
    type({
      id: type('string').describe('Integration ID'),
      'label?': type('string').describe('Label of the integration'),
      'configs?': type(
        type(
          type(
            type(
              type(
                type(type(HMACIntegrationConfigsSchema).or(APIKeyIntegrationConfigsSchema)).or(
                  HandledAPIKeyIntegrationConfigsSchema,
                ),
              ).or(HandledHMACConfigsSchema),
            ).or(BasicAuthIntegrationConfigsSchema),
          ).or(ShopifyIntegrationConfigsSchema),
        ).or(VercelLogDrainsIntegrationConfigsSchema),
      )
        .or(type({ '+': 'reject' }))
        .describe('Decrypted Key/Value object of the associated configuration for that provider'),
      'provider?': IntegrationProviderSchema,
      'features?': type(IntegrationFeatureSchema)
        .array()
        .describe('List of features to enable (see features list above)'),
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
  .input(type({ id: type('string').describe('Integration ID') }))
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
    type({
      id: type('string').describe('Integration ID'),
      source_id: type('string').describe('Source ID'),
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
    type({
      id: type('string').describe('Integration ID'),
      source_id: type('string').describe('Source ID'),
    }),
  )
  .output(DetachedIntegrationFromSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
