import { os } from '@orpc/server'
import { type } from 'arktype'

export const getDbaasIntegrationSettingsIntegrationTypeSourceTypeDestType = os
  .route({
    method: 'GET',
    path: '/dbaas-integration-settings/{integration-type}/{source-type}/{dest-type}',
    tags: ['dbaas'],
    description: '[BETA] Get DBaaS integration settings',
    successDescription: '200',
  })
  .input(
    type({
      'integration-type': type('string'),
      'source-type': type('string'),
      'dest-type': type('string'),
    }),
  )
  .output(
    type({
      'settings?': type({
        'properties?': type({}),
        'additionalProperties?': 'boolean',
        'type?': 'string',
        'title?': 'string',
      }).describe(
        'The JSON schema representing the settings for the given integration type, source, and destination service types.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
