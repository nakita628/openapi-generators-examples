import { os } from '@orpc/server'
import * as v from 'valibot'

export const getDbaasSettingsClickhouse = os
  .route({
    method: 'GET',
    path: '/dbaas-settings-clickhouse',
    tags: ['dbaas'],
    summary: '[BETA] Get DBaaS ClickHouse settings',
    successDescription: '200',
  })
  .output(
    v.partial(
      v.object({
        settings: v.partial(
          v.object({
            clickhouse: v.pipe(
              v.partial(
                v.object({
                  properties: v.object({}),
                  additionalProperties: v.boolean(),
                  type: v.string(),
                  title: v.string(),
                }),
              ),
              v.description('ClickHouse configuration values'),
            ),
          }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
