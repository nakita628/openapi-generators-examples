import { os } from '@orpc/server'
import { type } from 'arktype'

export const getDbaasSettingsThanos = os
  .route({
    method: 'GET',
    path: '/dbaas-settings-thanos',
    tags: ['dbaas'],
    summary: 'Get DBaaS Thanos settings',
    description: 'Get DBaaS Thanos settings',
    successDescription: '200',
  })
  .output(
    type({
      'settings?': type({
        'thanos?': type({
          'properties?': type({}),
          'additionalProperties?': 'boolean',
          'type?': 'string',
          'title?': 'string',
        }).describe('Thanos configuration values'),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
