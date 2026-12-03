import { os } from '@orpc/server'
import * as v from 'valibot'

export const getMe = os
  .route({
    method: 'GET',
    path: '/me',
    tags: ['User'],
    summary: 'API Key Owner',
    description:
      'the `/me` Postman API endpoint lets you access information about the authenticated user. You can retrieve the authenticated user\'s username, full name, e-mail address, and any other available information.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
    successDescription: 'Valid Response',
  })
  .output(
    v.partial(
      v.object({
        operations: v.array(
          v.partial(
            v.object({
              limit: v.pipe(v.number(), v.metadata({ examples: [1000000] })),
              name: v.pipe(v.string(), v.metadata({ examples: ['mock_usage'] })),
              overage: v.pipe(v.number(), v.metadata({ examples: [0] })),
              usage: v.pipe(v.number(), v.metadata({ examples: [2382] })),
            }),
          ),
        ),
        user: v.partial(
          v.object({
            avatar: v.pipe(
              v.string(),
              v.metadata({
                examples: ['https://www.gravatar.com/avatar/e1f3994f2632af3d1c8c2dcc168a10e6'],
              }),
            ),
            email: v.pipe(v.string(), v.metadata({ examples: ['janedoe@example.com'] })),
            fullName: v.pipe(v.string(), v.metadata({ examples: ['Jane Doe'] })),
            id: v.pipe(v.string(), v.metadata({ examples: ['631643'] })),
            isPublic: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
            username: v.pipe(v.string(), v.metadata({ examples: ['janedoe'] })),
          }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
