import { os } from '@orpc/server'
import * as z from 'zod'

export const postApiKeysDelete = os
  .route({
    method: 'POST',
    path: '/apiKeys.delete',
    tags: ['ApiKeys'],
    summary: 'Delete an API key',
    description:
      'Permanently revoke an API key. Any requests made with the key afterwards will be rejected.',
  })
  .input(z.object({ id: z.uuid().meta({ description: 'Unique identifier for the API key.' }) }))
  .output(
    z.object({
      success: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
