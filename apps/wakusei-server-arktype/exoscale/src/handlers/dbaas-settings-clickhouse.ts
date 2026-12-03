import { os } from '@orpc/server'
import { type } from 'arktype'

export const getDbaasSettingsClickhouse = os
  .route({
    method: 'GET',
    path: '/dbaas-settings-clickhouse',
    tags: ['dbaas'],
    summary: '[BETA] Get DBaaS ClickHouse settings',
    successDescription: '200',
  })
  .output(
    type({
      'settings?': type({
        'clickhouse?': type({
          'properties?': type({}),
          'additionalProperties?': 'boolean',
          'type?': 'string',
          'title?': 'string',
        }).describe('ClickHouse configuration values'),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
