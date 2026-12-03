import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.union([v.any(), v.any()]))
  .output(v.partial(v.object({ data: ShareSchema, policies: v.array(PolicySchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
