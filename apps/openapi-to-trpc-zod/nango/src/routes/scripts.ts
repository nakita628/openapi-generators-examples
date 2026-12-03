import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const scriptsRouter = t.router({
  getScriptsConfig: t.procedure
    .input(z.object({ format: z.enum(['nango', 'openai']).exactOptional() }))
    .output(
      z.object({
        providerConfigKey: z.string().exactOptional(),
        syncs: z
          .array(
            z.object({
              id: z.number().exactOptional(),
              name: z
                .string()
                .meta({ examples: ['github-issues'] })
                .exactOptional(),
              enabled: z.boolean().exactOptional(),
              type: z
                .string()
                .meta({ examples: ['sync'] })
                .exactOptional(),
              json_schema: z.object({}).exactOptional(),
              runs: z
                .string()
                .meta({ examples: ['every 30 minutes'] })
                .exactOptional(),
              track_deletes: z.boolean().exactOptional(),
              auto_start: z.boolean().exactOptional(),
              last_deployed: z
                .string()
                .meta({ examples: ['2024-02-01T09:09:03.502Z'] })
                .exactOptional(),
              is_public: z.boolean().exactOptional(),
              pre_built: z.boolean().exactOptional(),
              version: z
                .string()
                .meta({ examples: ['0.0.3'] })
                .exactOptional(),
              attributes: z.object({}).exactOptional(),
              input: z.object({}).exactOptional(),
              returns: z.array(z.string().meta({ examples: ['GithubIssue'] })).exactOptional(),
              description: z
                .string()
                .meta({
                  examples: [
                    "Fetches the Github issues from all a user's repositories.\nDetails: doesn't track deletes, metadata is not required.\n",
                  ],
                })
                .exactOptional(),
              scopes: z.array(z.string().meta({ examples: ['public_repo'] })).exactOptional(),
              endpoints: z.array(z.object({})).exactOptional(),
              webhookSubscriptions: z.array(z.string()).exactOptional(),
              models: z
                .array(z.object({ name: z.string(), fields: z.array(z.any()).exactOptional() }))
                .exactOptional(),
            }),
          )
          .exactOptional(),
        actions: z
          .array(
            z.object({
              id: z.number().exactOptional(),
              name: z
                .string()
                .meta({ examples: ['github-issues'] })
                .exactOptional(),
              type: z
                .string()
                .meta({ examples: ['action'] })
                .exactOptional(),
              last_deployed: z
                .string()
                .meta({ examples: ['2024-02-28T20:16:38.052Z'] })
                .exactOptional(),
              is_public: z
                .boolean()
                .meta({ examples: [false] })
                .exactOptional(),
              pre_built: z
                .boolean()
                .meta({ examples: [false] })
                .exactOptional(),
              version: z
                .string()
                .meta({ examples: ['4'] })
                .exactOptional(),
              attributes: z.object({}).exactOptional(),
              input: z.object({}).exactOptional(),
              returns: z.object({}).exactOptional(),
              description: z
                .string()
                .meta({
                  examples: [
                    "Fetches the Github issues from all a user's repositories.\nDetails: doesn't track deletes, metadata is not required.\n",
                  ],
                })
                .exactOptional(),
              scopes: z.array(z.string().meta({ examples: ['public_repo'] })).exactOptional(),
              endpoints: z.array(z.object({})).exactOptional(),
              models: z
                .array(z.object({ name: z.string(), fields: z.array(z.any()).exactOptional() }))
                .exactOptional(),
            }),
          )
          .meta({
            description: 'Deprecated action definitions. Use tools for new on-demand functions.',
          })
          .exactOptional(),
        'on-events': z.array(z.string()).exactOptional(),
        provider: z
          .string()
          .meta({ examples: ['github'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
