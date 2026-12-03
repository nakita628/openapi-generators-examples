import { os } from '@orpc/server'
import * as v from 'valibot'

export const postAuthConfig = os
  .route({
    method: 'POST',
    path: '/auth.config',
    tags: ['Auth'],
    summary: 'Retrieve auth config',
    description: 'Retrieve authentication options',
  })
  .output(
    v.partial(
      v.object({
        data: v.partial(
          v.object({
            name: v.pipe(v.string(), v.metadata({ examples: ['Acme Inc'] })),
            hostname: v.pipe(v.string(), v.metadata({ examples: ['acme-inc.getoutline.com'] })),
            services: v.array(
              v.partial(
                v.object({
                  id: v.pipe(v.string(), v.metadata({ examples: ['slack'] })),
                  name: v.pipe(v.string(), v.metadata({ examples: ['Slack'] })),
                  authUrl: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['https://acme-inc.getoutline.com/auth/slack'] }),
                  ),
                }),
              ),
            ),
          }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
