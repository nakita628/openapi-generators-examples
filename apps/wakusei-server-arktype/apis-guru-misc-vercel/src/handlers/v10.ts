import { os } from '@orpc/server'
import { type } from 'arktype'

export const postV10ProjectsIdOrNameEnv = os
  .route({
    method: 'POST',
    path: '/v10/projects/{idOrName}/env',
    tags: ['projects'],
    summary: 'Create one or more environment variables',
    description:
      'Create one ore more environment variables for a project by passing its `key`, `value`, `type` and `target` and by specifying the project by either passing the project `id` or `name` in the URL.',
    successDescription: 'The environment variable was created successfully',
  })
  .input(
    type({
      idOrName: type('string').describe('The unique project identifier or the project name'),
      'teamId?': type('string'),
    }),
  )
  .output(
    type(
      type(
        type({
          'configurationId?': 'string | null',
          'createdAt?': 'number',
          'createdBy?': 'string | null',
          'decrypted?': type('boolean').describe('Whether `value` is decrypted.'),
          'edgeConfigId?': 'string | null',
          'edgeConfigTokenId?': 'string | null',
          'gitBranch?': 'string',
          'id?': 'string',
          key: 'string',
          'target?': type(
            type(
              "'production' | 'preview' | 'development' | 'preview' | 'development' | 'preview' | 'development'",
            ).array(),
          ).or(
            "'production' | 'preview' | 'development' | 'preview' | 'development' | 'preview' | 'development'",
          ),
          type: "'secret' | 'system' | 'encrypted' | 'plain' | 'sensitive'",
          'updatedAt?': 'number',
          'updatedBy?': 'string | null',
          value: 'string',
        }),
      ).array(),
    ).or(
      type({
        'configurationId?': 'string | null',
        'createdAt?': 'number',
        'createdBy?': 'string | null',
        'decrypted?': type('boolean').describe('Whether `value` is decrypted.'),
        'edgeConfigId?': 'string | null',
        'edgeConfigTokenId?': 'string | null',
        'gitBranch?': 'string',
        'id?': 'string',
        'key?': 'string',
        'system?': 'boolean',
        'target?': type(
          type(
            "'production' | 'preview' | 'development' | 'preview' | 'development' | 'preview' | 'development'",
          ).array(),
        ).or(
          "'production' | 'preview' | 'development' | 'preview' | 'development' | 'preview' | 'development'",
        ),
        'type?': "'secret' | 'system' | 'encrypted' | 'plain' | 'sensitive'",
        'updatedAt?': 'number',
        'updatedBy?': 'string | null',
        'value?': 'string',
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
