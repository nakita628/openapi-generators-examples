import { os } from '@orpc/server'
import * as z from 'zod'
import { DbaasIntegrationSettingsDatadogSchema, OperationSchema } from '../components'

export const getDbaasExternalIntegrationSettingsDatadogIntegrationId = os
  .route({
    method: 'GET',
    path: '/dbaas-external-integration-settings-datadog/{integration-id}',
    tags: ['dbaas'],
    description: '[BETA] Get Datadog integration settings',
    successDescription: '200',
  })
  .input(z.object({ 'integration-id': z.uuid() }))
  .output(z.object({ settings: DbaasIntegrationSettingsDatadogSchema.exactOptional() }))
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
    z.object({
      'integration-id': z.uuid(),
      settings: DbaasIntegrationSettingsDatadogSchema.exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
