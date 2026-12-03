import { os } from '@orpc/server'
import { type } from 'arktype'

export const getDbaasSettingsGrafana = os
  .route({
    method: 'GET',
    path: '/dbaas-settings-grafana',
    tags: ['dbaas'],
    summary: 'Get DBaaS Grafana settings',
    description: 'Get DBaaS Grafana settings',
    successDescription: '200',
  })
  .output(
    type({
      'settings?': type({
        'grafana?': type({
          'properties?': type({}),
          'additionalProperties?': 'boolean',
          'type?': 'string',
          'title?': 'string',
        }).describe('Grafana configuration values'),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
