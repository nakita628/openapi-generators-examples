import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ClientTokenCreateSchema,
  ClientTokenSchema,
  ClientTokenStatusSchema,
  ClientTokensStatusQuerySchema,
  MetaSchema,
  PaginatedMetaSchema,
} from '../components'

export const getClientTokens = os
  .route({
    method: 'GET',
    path: '/client-tokens',
    tags: ['Client tokens'],
    summary: 'List client-side tokens',
    description:
      'Returns a paginated list of client-side tokens. Use the query parameters to [page through results](https://developer.paddle.com/api-reference/about/pagination).',
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      after: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(200),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      ),
      order_by: v.optional(v.optional(v.string(), 'id[DESC]')),
      status: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(ClientTokensStatusQuerySchema),
            ),
            ['active'],
          ),
        ),
      ),
    }),
  )
  .output(v.object({ data: v.array(ClientTokenSchema), meta: PaginatedMetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postClientTokens = os
  .route({
    method: 'POST',
    path: '/client-tokens',
    tags: ['Client tokens'],
    summary: 'Create a client-side token',
    description:
      'Creates a new client-side token.\n\nIf successful, your response includes a copy of the new client-side token entity.',
    successStatus: 201,
    successDescription:
      'The request has succeeded and a new resource has been created as a result.',
  })
  .input(ClientTokenCreateSchema)
  .output(v.object({ data: ClientTokenSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClientTokensClientTokenId = os
  .route({
    method: 'GET',
    path: '/client-tokens/{client_token_id}',
    tags: ['Client tokens'],
    summary: 'Get a client-side token',
    description: 'Returns a client-side token using its ID.',
    successDescription: 'The request has succeeded.',
  })
  .input(v.object({ client_token_id: v.string() }))
  .output(v.object({ data: ClientTokenSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchClientTokensClientTokenId = os
  .route({
    method: 'PATCH',
    path: '/client-tokens/{client_token_id}',
    tags: ['Client tokens'],
    summary: 'Update a client-side token',
    description:
      "Updates a client-side token using its ID.\n\nYou can revoke a client-side token by changing its `status` to `revoked`. Client-side tokens that are revoked can't be updated to `active`.\n\nIf successful, your response includes a copy of the updated client-side token entity.",
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      client_token_id: v.string(),
      status: v.optional(ClientTokenStatusSchema, 'active'),
    }),
  )
  .output(v.object({ data: ClientTokenSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
