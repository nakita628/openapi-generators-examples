import { os } from '@orpc/server'
import { type } from 'arktype'

export const getDbaasSettingsValkey = os
  .route({
    method: 'GET',
    path: '/dbaas-settings-valkey',
    tags: ['dbaas'],
    summary: 'Get DBaaS Valkey settings',
    description: 'Returns the default settings for Valkey.',
    successDescription: '200',
  })
  .output(
    type({
      'settings?': type({
        'valkey?': type({
          'properties?': type({}),
          'additionalProperties?': 'boolean',
          'type?': 'string',
          'title?': 'string',
        }).describe('Valkey configuration values'),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
