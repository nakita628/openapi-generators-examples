import { os } from '@orpc/server'
import { type } from 'arktype'

export const getDbaasSettingsOpensearch = os
  .route({
    method: 'GET',
    path: '/dbaas-settings-opensearch',
    tags: ['dbaas'],
    summary: 'Get DBaaS OpenSearch settings',
    description: 'Get DBaaS OpenSearch settings',
    successDescription: '200',
  })
  .output(
    type({
      'settings?': type({
        'opensearch?': type({
          'properties?': type({}),
          'additionalProperties?': 'boolean',
          'type?': 'string',
          'title?': 'string',
        }).describe('OpenSearch configuration values'),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
