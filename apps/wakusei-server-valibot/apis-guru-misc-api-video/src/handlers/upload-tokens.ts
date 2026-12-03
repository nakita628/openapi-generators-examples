import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      sortBy: v.optional(v.picklist(['createdAt', 'ttl'])),
      sortOrder: v.optional(v.picklist(['asc', 'desc'])),
      currentPage: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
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
  .input(v.object({ uploadToken: v.string() }))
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
  .input(v.object({ uploadToken: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
