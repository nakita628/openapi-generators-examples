import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.partial(
      v.object({
        settings: v.partial(
          v.object({
            opensearch: v.pipe(
              v.partial(
                v.object({
                  properties: v.object({}),
                  additionalProperties: v.boolean(),
                  type: v.string(),
                  title: v.string(),
                }),
              ),
              v.description('OpenSearch configuration values'),
            ),
          }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
