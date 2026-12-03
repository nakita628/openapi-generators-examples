import { os } from '@orpc/server'
import { type } from 'arktype'

export const getDbaasSettingsMysql = os
  .route({
    method: 'GET',
    path: '/dbaas-settings-mysql',
    tags: ['dbaas'],
    summary: 'Get DBaaS MySQL settings',
    description: 'Get DBaaS MySQL settings',
    successDescription: '200',
  })
  .output(
    type({
      'settings?': type({
        'mysql?': type({
          'properties?': type({}),
          'additionalProperties?': 'boolean',
          'type?': 'string',
          'title?': 'string',
        }).describe('mysql.conf configuration values'),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
