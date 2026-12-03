import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { OAuthClientSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const oauthClientsUpdateRouter = t.router({
  postOauthClientsUpdate: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the OAuth client.'),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description('Name of the OAuth client.'),
            v.metadata({ examples: ['My App'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('A short description of this OAuth client.'),
            v.metadata({ examples: ["Integrate Acme Inc's services into Outline."] }),
          ),
        ),
        developerName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description('The name of the developer who created this OAuth client.'),
            v.metadata({ examples: ['Acme Inc'] }),
          ),
        ),
        developerUrl: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1024)),
            v.description('The URL of the developer who created this OAuth client.'),
            v.metadata({ examples: ['https://example.com'] }),
          ),
        ),
        avatarUrl: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1024)),
            v.description('A URL pointing to an image representing the OAuth client.'),
          ),
        ),
        redirectUris: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.maxCodePoints(1024))),
            v.description(
              'List of redirect URIs for the OAuth client. Each entry must be an absolute URL that includes a scheme, for example `https://example.com/callback`. Private-use URI schemes for native applications are also accepted, for example `com.example.app:/oauth2redirect` (see RFC 8252).',
            ),
            v.metadata({
              examples: [['https://example.com/callback', 'com.example.app:/oauth2redirect']],
            }),
          ),
        ),
        published: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the OAuth client is available to other workspaces.'),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: OAuthClientSchema, policies: v.array(PolicySchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
