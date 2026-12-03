import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  APIKeySchema,
  IdSchema,
  KeySchema,
  PaginationCountSchema,
  PaginationLengthSchema,
  PaginationPageSchema,
  PaginationPageTotalSchema,
} from '../components'

export const getKeys = os
  .route({
    method: 'GET',
    path: '/keys/',
    tags: ['API Keys'],
    summary: 'List API keys allowed to operate on account',
    successDescription: 'API Key list',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      length: v.optional(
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
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      ordering: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-changed'] }))),
      search: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        count: PaginationCountSchema,
        length: PaginationLengthSchema,
        page: PaginationPageSchema,
        page_total: PaginationPageTotalSchema,
        results: v.pipe(v.array(KeySchema), v.description('API key objects')),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKeys = os
  .route({
    method: 'POST',
    path: '/keys/',
    tags: ['API Keys'],
    summary: 'Create account API key',
    successStatus: 201,
    successDescription: 'API Key object',
  })
  .input(APIKeySchema)
  .output(APIKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKeysId = os
  .route({
    method: 'GET',
    path: '/keys/{id}/',
    tags: ['API Keys'],
    summary: 'Retrieve account API key',
    successDescription: 'API Key object',
  })
  .input(v.object({ id: IdSchema }))
  .output(APIKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteKeysId = os
  .route({
    method: 'DELETE',
    path: '/keys/{id}/',
    tags: ['API Keys'],
    summary: 'Delete account API key',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ id: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
