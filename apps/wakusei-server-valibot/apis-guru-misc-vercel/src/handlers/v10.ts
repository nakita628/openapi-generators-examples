import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      idOrName: v.pipe(
        v.string(),
        v.description('The unique project identifier or the project name'),
        v.metadata({ examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'] }),
      ),
      teamId: v.optional(v.string()),
    }),
  )
  .output(
    v.union([
      v.array(
        v.object({
          configurationId: v.optional(v.nullable(v.string())),
          createdAt: v.optional(v.number()),
          createdBy: v.optional(v.nullable(v.string())),
          decrypted: v.optional(
            v.pipe(v.boolean(), v.description('Whether `value` is decrypted.')),
          ),
          edgeConfigId: v.optional(v.nullable(v.string())),
          edgeConfigTokenId: v.optional(v.nullable(v.string())),
          gitBranch: v.optional(v.string()),
          id: v.optional(v.string()),
          key: v.string(),
          target: v.optional(
            v.union([
              v.array(
                v.picklist([
                  'production',
                  'preview',
                  'development',
                  'preview',
                  'development',
                  'preview',
                  'development',
                ]),
              ),
              v.picklist([
                'production',
                'preview',
                'development',
                'preview',
                'development',
                'preview',
                'development',
              ]),
            ]),
          ),
          type: v.picklist(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
          updatedAt: v.optional(v.number()),
          updatedBy: v.optional(v.nullable(v.string())),
          value: v.string(),
        }),
      ),
      v.partial(
        v.object({
          configurationId: v.nullable(v.string()),
          createdAt: v.number(),
          createdBy: v.nullable(v.string()),
          decrypted: v.pipe(v.boolean(), v.description('Whether `value` is decrypted.')),
          edgeConfigId: v.nullable(v.string()),
          edgeConfigTokenId: v.nullable(v.string()),
          gitBranch: v.string(),
          id: v.string(),
          key: v.string(),
          system: v.boolean(),
          target: v.union([
            v.array(
              v.picklist([
                'production',
                'preview',
                'development',
                'preview',
                'development',
                'preview',
                'development',
              ]),
            ),
            v.picklist([
              'production',
              'preview',
              'development',
              'preview',
              'development',
              'preview',
              'development',
            ]),
          ]),
          type: v.picklist(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
          updatedAt: v.number(),
          updatedBy: v.nullable(v.string()),
          value: v.string(),
        }),
      ),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
