import { os } from '@orpc/server'
import { type } from 'arktype'

export const getDbaasSettingsPg = os
  .route({
    method: 'GET',
    path: '/dbaas-settings-pg',
    tags: ['dbaas'],
    summary: 'Get DBaaS PostgreSQL settings',
    description: 'Get DBaaS PostgreSQL settings',
    successDescription: '200',
  })
  .output(
    type({
      'settings?': type({
        'pg?': type({
          'properties?': type({}),
          'additionalProperties?': 'boolean',
          'type?': 'string',
          'title?': 'string',
        }).describe('postgresql.conf configuration values'),
        'pglookout?': type({
          'properties?': type({}),
          'additionalProperties?': 'boolean',
          'type?': 'string',
          'title?': 'string',
        }).describe('PGLookout settings'),
        'pgbouncer?': type({
          'properties?': type({}),
          'additionalProperties?': 'boolean',
          'type?': 'string',
          'title?': 'string',
        }).describe('PGBouncer connection pooling settings'),
        'timescaledb?': type({
          'properties?': type({}),
          'additionalProperties?': 'boolean',
          'type?': 'string',
          'title?': 'string',
        }).describe('TimescaleDB extension configuration values'),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
