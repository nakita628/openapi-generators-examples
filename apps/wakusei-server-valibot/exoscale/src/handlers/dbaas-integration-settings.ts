import { os } from '@orpc/server'
import * as v from 'valibot'

export const getDbaasIntegrationSettingsIntegrationTypeSourceTypeDestType = os
  .route({
    method: 'GET',
    path: '/dbaas-integration-settings/{integration-type}/{source-type}/{dest-type}',
    tags: ['dbaas'],
    description: '[BETA] Get DBaaS integration settings',
    successDescription: '200',
  })
  .input(
    v.object({
      'integration-type': v.string(),
      'source-type': v.string(),
      'dest-type': v.string(),
    }),
  )
  .output(
    v.partial(
      v.object({
        settings: v.pipe(
          v.partial(
            v.object({
              properties: v.object({}),
              additionalProperties: v.boolean(),
              type: v.string(),
              title: v.string(),
            }),
          ),
          v.description(
            'The JSON schema representing the settings for the given integration type, source, and destination service types.',
          ),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
