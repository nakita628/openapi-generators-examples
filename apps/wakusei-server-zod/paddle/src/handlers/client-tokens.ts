import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      after: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(200),
        )
        .default(50)
        .exactOptional(),
      order_by: z.string().default('id[DESC]').exactOptional(),
      status: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(ClientTokensStatusQuerySchema),
            )
            .default(['active']),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(ClientTokenSchema), meta: PaginatedMetaSchema }))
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
  .output(z.object({ data: ClientTokenSchema, meta: MetaSchema }))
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
  .input(z.object({ client_token_id: z.string() }))
  .output(z.object({ data: ClientTokenSchema, meta: MetaSchema }))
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
    z.object({ client_token_id: z.string(), status: ClientTokenStatusSchema.default('active') }),
  )
  .output(z.object({ data: ClientTokenSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
