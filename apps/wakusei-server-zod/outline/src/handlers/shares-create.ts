import { os } from '@orpc/server'
import * as z from 'zod'
import { PolicySchema, ShareSchema } from '../components'

export const postSharesCreate = os
  .route({
    method: 'POST',
    path: '/shares.create',
    tags: ['Shares'],
    summary: 'Create a share',
    description:
      'Creates a new share link that can be used by to access a document or collection. If you request multiple shares for the same resource with the same API key, the same share object will be returned. By default all shares are unpublished. Exactly one of `documentId` or `collectionId` must be provided.',
  })
  .input(z.xor([z.any(), z.any()]))
  .output(
    z.object({
      data: ShareSchema.exactOptional(),
      policies: z.array(PolicySchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
