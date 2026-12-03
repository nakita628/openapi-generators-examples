import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'after?': type('string'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'order_by?': type('string'),
      'status?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ClientTokensStatusQuerySchema).array(),
        ),
      ),
    }),
  )
  .output(type({ data: type(ClientTokenSchema).array(), meta: PaginatedMetaSchema }))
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
  .output(type({ data: ClientTokenSchema, meta: MetaSchema }))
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
  .input(type({ client_token_id: type('string') }))
  .output(type({ data: ClientTokenSchema, meta: MetaSchema }))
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
  .input(type({ client_token_id: type('string'), status: ClientTokenStatusSchema }))
  .output(type({ data: ClientTokenSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
