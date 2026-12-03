import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const v10Router = t.router({
  postV10ProjectsIdOrNameEnv: t.procedure
    .input(
      v.object({
        idOrName: v.pipe(
          v.string(),
          v.description('The unique project identifier or the project name'),
          v.metadata({ examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'] }),
        ),
        teamId: v.optional(v.string()),
        body: v.union([
          v.object({
            gitBranch: v.optional(
              v.pipe(
                v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
                v.description('The git branch of the environment variable'),
                v.metadata({ examples: ['feature-1'] }),
              ),
            ),
            key: v.pipe(
              v.string(),
              v.description('The name of the environment variable'),
              v.metadata({ examples: ['API_URL'] }),
            ),
            target: v.pipe(
              v.array(
                v.picklist([
                  'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
                  'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe',
                  'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
                ]),
              ),
              v.description('The target environment of the environment variable'),
              v.metadata({ examples: [['production', 'preview']] }),
            ),
            type: v.pipe(
              v.picklist(['system', 'secret', 'encrypted', 'plain', 'sensitive']),
              v.description('The type of environment variable'),
              v.metadata({ examples: ['plain'] }),
            ),
            value: v.pipe(
              v.string(),
              v.description('The value of the environment variable'),
              v.metadata({ examples: ['https://api.vercel.com'] }),
            ),
          }),
          v.array(
            v.object({
              gitBranch: v.optional(
                v.pipe(
                  v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
                  v.description('The git branch of the environment variable'),
                  v.metadata({ examples: ['feature-1'] }),
                ),
              ),
              key: v.pipe(
                v.string(),
                v.description('The name of the environment variable'),
                v.metadata({ examples: ['API_URL'] }),
              ),
              target: v.pipe(
                v.array(
                  v.picklist([
                    'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
                    'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe',
                    'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
                  ]),
                ),
                v.description('The target environment of the environment variable'),
                v.metadata({ examples: [['production', 'preview']] }),
              ),
              type: v.pipe(
                v.picklist(['system', 'secret', 'encrypted', 'plain', 'sensitive']),
                v.description('The type of environment variable'),
                v.metadata({ examples: ['plain'] }),
              ),
              value: v.pipe(
                v.string(),
                v.description('The value of the environment variable'),
                v.metadata({ examples: ['https://api.vercel.com'] }),
              ),
            }),
          ),
        ]),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
