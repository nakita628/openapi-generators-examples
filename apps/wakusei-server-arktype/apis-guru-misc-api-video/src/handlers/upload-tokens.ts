import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'sortBy?': type("'createdAt' | 'ttl'"),
      'sortOrder?': type("'asc' | 'desc'"),
      'currentPage?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
  .input(type({ uploadToken: type('string') }))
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
  .input(type({ uploadToken: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
