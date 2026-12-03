import { os } from '@orpc/server'
import { type } from 'arktype'
import { DbaasIntegrationSettingsDatadogSchema, OperationSchema } from '../components'

export const getDbaasExternalIntegrationSettingsDatadogIntegrationId = os
  .route({
    method: 'GET',
    path: '/dbaas-external-integration-settings-datadog/{integration-id}',
    tags: ['dbaas'],
    description: '[BETA] Get Datadog integration settings',
    successDescription: '200',
  })
  .input(type({ 'integration-id': type('string.uuid') }))
  .output(type({ 'settings?': DbaasIntegrationSettingsDatadogSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDbaasExternalIntegrationSettingsDatadogIntegrationId = os
  .route({
    method: 'POST',
    path: '/dbaas-external-integration-settings-datadog/{integration-id}',
    tags: ['dbaas'],
    description: '[BETA] Manage Datadog integration settings',
    successDescription: '200',
  })
  .input(
    type({
      'integration-id': type('string.uuid'),
      'settings?': DbaasIntegrationSettingsDatadogSchema,
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
