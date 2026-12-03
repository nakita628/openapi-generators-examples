import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.partial(
      v.object({
        settings: v.partial(
          v.object({
            thanos: v.pipe(
              v.partial(
                v.object({
                  properties: v.object({}),
                  additionalProperties: v.boolean(),
                  type: v.string(),
                  title: v.string(),
                }),
              ),
              v.description('Thanos configuration values'),
            ),
          }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
