import { os } from '@orpc/server'
import * as z from 'zod'

export const postAuthConfig = os
  .route({
    method: 'POST',
    path: '/auth.config',
    tags: ['Auth'],
    summary: 'Retrieve auth config',
    description: 'Retrieve authentication options',
  })
  .output(
    z.object({
      data: z
        .object({
          name: z
            .string()
            .meta({ examples: ['Acme Inc'] })
            .exactOptional(),
          hostname: z
            .string()
            .meta({ examples: ['acme-inc.getoutline.com'] })
            .exactOptional(),
          services: z
            .array(
              z.object({
                id: z
                  .string()
                  .meta({ examples: ['slack'] })
                  .exactOptional(),
                name: z
                  .string()
                  .meta({ examples: ['Slack'] })
                  .exactOptional(),
                authUrl: z
                  .string()
                  .meta({ examples: ['https://acme-inc.getoutline.com/auth/slack'] })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
