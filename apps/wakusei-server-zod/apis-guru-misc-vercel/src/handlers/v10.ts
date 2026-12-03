import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      idOrName: z
        .string()
        .meta({
          description: 'The unique project identifier or the project name',
          examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'],
        }),
      teamId: z.string().exactOptional(),
    }),
  )
  .output(
    z.xor([
      z.array(
        z.object({
          configurationId: z.string().nullable().exactOptional(),
          createdAt: z.number().exactOptional(),
          createdBy: z.string().nullable().exactOptional(),
          decrypted: z
            .boolean()
            .meta({ description: 'Whether `value` is decrypted.' })
            .exactOptional(),
          edgeConfigId: z.string().nullable().exactOptional(),
          edgeConfigTokenId: z.string().nullable().exactOptional(),
          gitBranch: z.string().exactOptional(),
          id: z.string().exactOptional(),
          key: z.string(),
          target: z
            .xor([
              z.array(
                z.enum([
                  'production',
                  'preview',
                  'development',
                  'preview',
                  'development',
                  'preview',
                  'development',
                ]),
              ),
              z.enum([
                'production',
                'preview',
                'development',
                'preview',
                'development',
                'preview',
                'development',
              ]),
            ])
            .exactOptional(),
          type: z.enum(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
          updatedAt: z.number().exactOptional(),
          updatedBy: z.string().nullable().exactOptional(),
          value: z.string(),
        }),
      ),
      z.object({
        configurationId: z.string().nullable().exactOptional(),
        createdAt: z.number().exactOptional(),
        createdBy: z.string().nullable().exactOptional(),
        decrypted: z
          .boolean()
          .meta({ description: 'Whether `value` is decrypted.' })
          .exactOptional(),
        edgeConfigId: z.string().nullable().exactOptional(),
        edgeConfigTokenId: z.string().nullable().exactOptional(),
        gitBranch: z.string().exactOptional(),
        id: z.string().exactOptional(),
        key: z.string().exactOptional(),
        system: z.boolean().exactOptional(),
        target: z
          .xor([
            z.array(
              z.enum([
                'production',
                'preview',
                'development',
                'preview',
                'development',
                'preview',
                'development',
              ]),
            ),
            z.enum([
              'production',
              'preview',
              'development',
              'preview',
              'development',
              'preview',
              'development',
            ]),
          ])
          .exactOptional(),
        type: z.enum(['secret', 'system', 'encrypted', 'plain', 'sensitive']).exactOptional(),
        updatedAt: z.number().exactOptional(),
        updatedBy: z.string().nullable().exactOptional(),
        value: z.string().exactOptional(),
      }),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
