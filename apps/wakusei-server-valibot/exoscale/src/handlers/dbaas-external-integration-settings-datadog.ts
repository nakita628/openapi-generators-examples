import { os } from '@orpc/server'
import * as v from 'valibot'
import { DbaasIntegrationSettingsDatadogSchema, OperationSchema } from '../components'

export const getDbaasExternalIntegrationSettingsDatadogIntegrationId = os
  .route({
    method: 'GET',
    path: '/dbaas-external-integration-settings-datadog/{integration-id}',
    tags: ['dbaas'],
    description: '[BETA] Get Datadog integration settings',
    successDescription: '200',
  })
  .input(
    v.object({
      'integration-id': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ settings: DbaasIntegrationSettingsDatadogSchema })))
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
    v.object({
      'integration-id': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      settings: v.optional(DbaasIntegrationSettingsDatadogSchema),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
