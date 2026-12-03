import { os } from '@orpc/server'
import * as v from 'valibot'

export const getScriptsConfig = os
  .route({
    method: 'GET',
    path: '/scripts/config',
    summary: 'Get scripts configuration',
    description: 'Return the configuration for all integration functions.',
    successDescription: 'Successfully returned integration functions config',
  })
  .input(v.object({ format: v.optional(v.picklist(['nango', 'openai'])) }))
  .output(
    v.partial(
      v.object({
        providerConfigKey: v.string(),
        syncs: v.array(
          v.partial(
            v.object({
              id: v.number(),
              name: v.pipe(v.string(), v.metadata({ examples: ['github-issues'] })),
              enabled: v.boolean(),
              type: v.pipe(v.string(), v.metadata({ examples: ['sync'] })),
              json_schema: v.object({}),
              runs: v.pipe(v.string(), v.metadata({ examples: ['every 30 minutes'] })),
              track_deletes: v.boolean(),
              auto_start: v.boolean(),
              last_deployed: v.pipe(
                v.string(),
                v.metadata({ examples: ['2024-02-01T09:09:03.502Z'] }),
              ),
              is_public: v.boolean(),
              pre_built: v.boolean(),
              version: v.pipe(v.string(), v.metadata({ examples: ['0.0.3'] })),
              attributes: v.object({}),
              input: v.object({}),
              returns: v.array(v.pipe(v.string(), v.metadata({ examples: ['GithubIssue'] }))),
              description: v.pipe(
                v.string(),
                v.metadata({
                  examples: [
                    "Fetches the Github issues from all a user's repositories.\nDetails: doesn't track deletes, metadata is not required.\n",
                  ],
                }),
              ),
              scopes: v.array(v.pipe(v.string(), v.metadata({ examples: ['public_repo'] }))),
              endpoints: v.array(v.object({})),
              webhookSubscriptions: v.array(v.string()),
              models: v.array(v.object({ name: v.string(), fields: v.optional(v.array(v.any())) })),
            }),
          ),
        ),
        actions: v.pipe(
          v.array(
            v.partial(
              v.object({
                id: v.number(),
                name: v.pipe(v.string(), v.metadata({ examples: ['github-issues'] })),
                type: v.pipe(v.string(), v.metadata({ examples: ['action'] })),
                last_deployed: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['2024-02-28T20:16:38.052Z'] }),
                ),
                is_public: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                pre_built: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                version: v.pipe(v.string(), v.metadata({ examples: ['4'] })),
                attributes: v.object({}),
                input: v.object({}),
                returns: v.object({}),
                description: v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      "Fetches the Github issues from all a user's repositories.\nDetails: doesn't track deletes, metadata is not required.\n",
                    ],
                  }),
                ),
                scopes: v.array(v.pipe(v.string(), v.metadata({ examples: ['public_repo'] }))),
                endpoints: v.array(v.object({})),
                models: v.array(
                  v.object({ name: v.string(), fields: v.optional(v.array(v.any())) }),
                ),
              }),
            ),
          ),
          v.description('Deprecated action definitions. Use tools for new on-demand functions.'),
        ),
        'on-events': v.array(v.string()),
        provider: v.pipe(v.string(), v.metadata({ examples: ['github'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
