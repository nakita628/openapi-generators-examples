import { os } from '@orpc/server'
import * as z from 'zod'

export const getDbaasIntegrationSettingsIntegrationTypeSourceTypeDestType = os
  .route({
    method: 'GET',
    path: '/dbaas-integration-settings/{integration-type}/{source-type}/{dest-type}',
    tags: ['dbaas'],
    description: '[BETA] Get DBaaS integration settings',
    successDescription: '200',
  })
  .input(
    z.object({
      'integration-type': z.string(),
      'source-type': z.string(),
      'dest-type': z.string(),
    }),
  )
  .output(
    z.object({
      settings: z
        .object({
          properties: z.object({}).exactOptional(),
          additionalProperties: z.boolean().exactOptional(),
          type: z.string().exactOptional(),
          title: z.string().exactOptional(),
        })
        .meta({
          description:
            'The JSON schema representing the settings for the given integration type, source, and destination service types.',
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
