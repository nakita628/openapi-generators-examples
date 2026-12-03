import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.partial(
      v.object({
        settings: v.partial(
          v.object({
            grafana: v.pipe(
              v.partial(
                v.object({
                  properties: v.object({}),
                  additionalProperties: v.boolean(),
                  type: v.string(),
                  title: v.string(),
                }),
              ),
              v.description('Grafana configuration values'),
            ),
          }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
