import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const v10Router = t.router({
  postV10ProjectsIdOrNameEnv: t.procedure
    .input(
      z.object({
        idOrName: z
          .string()
          .meta({
            description: 'The unique project identifier or the project name',
            examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'],
          }),
        teamId: z.string().exactOptional(),
        body: z.xor([
          z.object({
            gitBranch: z
              .string()
              .max(250)
              .nullable()
              .meta({
                description: 'The git branch of the environment variable',
                examples: ['feature-1'],
              })
              .exactOptional(),
            key: z
              .string()
              .meta({ description: 'The name of the environment variable', examples: ['API_URL'] }),
            target: z
              .array(
                z.enum([
                  'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
                  'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe',
                  'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
                ]),
              )
              .meta({
                description: 'The target environment of the environment variable',
                examples: [['production', 'preview']],
              }),
            type: z
              .enum(['system', 'secret', 'encrypted', 'plain', 'sensitive'])
              .meta({ description: 'The type of environment variable', examples: ['plain'] }),
            value: z
              .string()
              .meta({
                description: 'The value of the environment variable',
                examples: ['https://api.vercel.com'],
              }),
          }),
          z.array(
            z.object({
              gitBranch: z
                .string()
                .max(250)
                .nullable()
                .meta({
                  description: 'The git branch of the environment variable',
                  examples: ['feature-1'],
                })
                .exactOptional(),
              key: z
                .string()
                .meta({
                  description: 'The name of the environment variable',
                  examples: ['API_URL'],
                }),
              target: z
                .array(
                  z.enum([
                    'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
                    'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe',
                    'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
                  ]),
                )
                .meta({
                  description: 'The target environment of the environment variable',
                  examples: [['production', 'preview']],
                }),
              type: z
                .enum(['system', 'secret', 'encrypted', 'plain', 'sensitive'])
                .meta({ description: 'The type of environment variable', examples: ['plain'] }),
              value: z
                .string()
                .meta({
                  description: 'The value of the environment variable',
                  examples: ['https://api.vercel.com'],
                }),
            }),
          ),
        ]),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
