import { os } from '@orpc/server'
import * as z from 'zod'
import { ApiKeySchema } from '../components'

export const postApiKeysCreate = os
  .route({
    method: 'POST',
    path: '/apiKeys.create',
    tags: ['ApiKeys'],
    summary: 'Create an API key',
    description:
      'Create a new personal API key for the authenticated user. The full key `value` is only returned in this response and cannot be retrieved again, so it should be stored securely.',
  })
  .input(
    z.object({
      name: z.string().max(255).meta({ description: 'A name to identify the API key.' }),
      expiresAt: z.iso
        .datetime({ offset: true })
        .meta({ description: 'An optional date and time when the key should expire.' })
        .exactOptional(),
      scope: z
        .array(z.string())
        .meta({
          description: 'An optional list of scopes to restrict which endpoints the key can access.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: ApiKeySchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
