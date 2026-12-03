import { os } from '@orpc/server'
import * as z from 'zod'
import { ResourceTokenListSchema, ResourceTokenSchema } from '../components'

export const getTokensBucketsBucketIdFilesFileId = os
  .route({
    method: 'GET',
    path: '/tokens/buckets/{bucketId}/files/{fileId}',
    tags: ['tokens'],
    summary: 'List tokens',
    description:
      'List all the tokens created for a specific file or bucket. You can use the query params to filter your results.',
    successDescription: 'Resource Tokens List',
  })
  .input(
    z.object({ bucketId: z.string(), fileId: z.string(), queries: z.string().exactOptional() }),
  )
  .output(ResourceTokenListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTokensBucketsBucketIdFilesFileId = os
  .route({
    method: 'POST',
    path: '/tokens/buckets/{bucketId}/files/{fileId}',
    tags: ['tokens'],
    summary: 'Create file token',
    description:
      'Create a new token. A token is linked to a file. Token can be passed as a request URL search parameter.',
    successStatus: 201,
    successDescription: 'ResourceToken',
  })
  .input(
    z.object({
      bucketId: z.string(),
      fileId: z.string(),
      expire: z.string().meta({ description: 'Token expiry date' }).exactOptional(),
    }),
  )
  .output(ResourceTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTokensTokenId = os
  .route({
    method: 'GET',
    path: '/tokens/{tokenId}',
    tags: ['tokens'],
    summary: 'Get token',
    description: 'Get a token by its unique ID.',
    successDescription: 'ResourceToken',
  })
  .input(z.object({ tokenId: z.string() }))
  .output(ResourceTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTokensTokenId = os
  .route({
    method: 'DELETE',
    path: '/tokens/{tokenId}',
    tags: ['tokens'],
    summary: 'Delete token',
    description: 'Delete a token by its unique ID.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(z.object({ tokenId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTokensTokenId = os
  .route({
    method: 'PATCH',
    path: '/tokens/{tokenId}',
    tags: ['tokens'],
    summary: 'Update token',
    description:
      "Update a token by its unique ID. Use this endpoint to update a token's expiry date.",
    successDescription: 'ResourceToken',
  })
  .input(
    z.object({
      tokenId: z.string(),
      expire: z.string().meta({ description: 'File token expiry date' }).exactOptional(),
    }),
  )
  .output(ResourceTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
