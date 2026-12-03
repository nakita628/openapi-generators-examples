import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      operations: z
        .array(
          z.object({
            limit: z
              .number()
              .meta({ examples: [1000000] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['mock_usage'] })
              .exactOptional(),
            overage: z
              .number()
              .meta({ examples: [0] })
              .exactOptional(),
            usage: z
              .number()
              .meta({ examples: [2382] })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      user: z
        .object({
          avatar: z
            .string()
            .meta({
              examples: ['https://www.gravatar.com/avatar/e1f3994f2632af3d1c8c2dcc168a10e6'],
            })
            .exactOptional(),
          email: z
            .string()
            .meta({ examples: ['janedoe@example.com'] })
            .exactOptional(),
          fullName: z
            .string()
            .meta({ examples: ['Jane Doe'] })
            .exactOptional(),
          id: z
            .string()
            .meta({ examples: ['631643'] })
            .exactOptional(),
          isPublic: z
            .boolean()
            .meta({ examples: [false] })
            .exactOptional(),
          username: z
            .string()
            .meta({ examples: ['janedoe'] })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
