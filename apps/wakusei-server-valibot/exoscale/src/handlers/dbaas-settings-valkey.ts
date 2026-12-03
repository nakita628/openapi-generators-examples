import { os } from '@orpc/server'
import * as v from 'valibot'

export const getDbaasSettingsValkey = os
  .route({
    method: 'GET',
    path: '/dbaas-settings-valkey',
    tags: ['dbaas'],
    summary: 'Get DBaaS Valkey settings',
    description: 'Returns the default settings for Valkey.',
    successDescription: '200',
  })
  .output(
    v.partial(
      v.object({
        settings: v.partial(
          v.object({
            valkey: v.pipe(
              v.partial(
                v.object({
                  properties: v.object({}),
                  additionalProperties: v.boolean(),
                  type: v.string(),
                  title: v.string(),
                }),
              ),
              v.description('Valkey configuration values'),
            ),
          }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
