import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.partial(
      v.object({
        settings: v.partial(
          v.object({
            mysql: v.pipe(
              v.partial(
                v.object({
                  properties: v.object({}),
                  additionalProperties: v.boolean(),
                  type: v.string(),
                  title: v.string(),
                }),
              ),
              v.description('mysql.conf configuration values'),
            ),
          }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
