import { os } from '@orpc/server'
import * as z from 'zod'
import { TokenCreatePayloadSchema, TokenListResponseSchema, UploadTokenSchema } from '../components'

export const getUploadTokens = os
  .route({
    method: 'GET',
    path: '/upload-tokens',
    tags: ['Videos - Delegated upload'],
    summary: 'List all active upload tokens.',
    description:
      'A delegated token is used to allow secure uploads without exposing your API key. Use this endpoint to retrieve a list of all currently active delegated tokens.\nTutorials using [delegated upload](https://api.video/blog/endpoints/delegated-upload).',
    successDescription: 'Success',
  })
  .input(
    z.object({
      sortBy: z.enum(['createdAt', 'ttl']).exactOptional(),
      sortOrder: z.enum(['asc', 'desc']).exactOptional(),
      currentPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(25)
        .exactOptional(),
    }),
  )
  .output(TokenListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUploadTokens = os
  .route({
    method: 'POST',
    path: '/upload-tokens',
    tags: ['Videos - Delegated upload'],
    summary: 'Generate an upload token',
    description:
      'Use this endpoint to generate an upload token. You can use this token to authenticate video uploads while keeping your API key safe. Tutorials using [delegated upload](https://api.video/blog/endpoints/delegated-upload).',
    successDescription: 'Success',
  })
  .input(TokenCreatePayloadSchema)
  .output(UploadTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUploadTokensUploadToken = os
  .route({
    method: 'GET',
    path: '/upload-tokens/{uploadToken}',
    tags: ['Videos - Delegated upload'],
    summary: 'Show upload token',
    description:
      'You can retrieve details about a specific upload token if you have the unique identifier for the upload token. Add it in the path of the endpoint. Details include time-to-live (ttl), when the token was created, and when it will expire.',
    successDescription: 'Success',
  })
  .input(z.object({ uploadToken: z.string() }))
  .output(UploadTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUploadTokensUploadToken = os
  .route({
    method: 'DELETE',
    path: '/upload-tokens/{uploadToken}',
    tags: ['Videos - Delegated upload'],
    summary: 'Delete an upload token',
    description:
      'Delete an existing upload token. This is especially useful for tokens you may have created that do not expire.',
    successStatus: 204,
  })
  .input(z.object({ uploadToken: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
