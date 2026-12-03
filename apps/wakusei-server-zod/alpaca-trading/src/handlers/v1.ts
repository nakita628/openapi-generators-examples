import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CreateLocateRequestSchema,
  ListLocateQuotesResponseSchema,
  ListLocatesResponseSchema,
  LocateSchema,
  LocateStatusSchema,
} from '../components'

export const getV1Locates = os
  .route({
    method: 'GET',
    path: '/v1/locates',
    tags: ['Locates'],
    summary: 'List Locates',
    description:
      'Returns locates filtered by status, symbol, or date range. Results are sorted by `created_at` descending, with `id` descending as the tie-breaker. This endpoint is not available in paper trading.',
    successDescription:
      'Returns a list of locates for the account, or an empty list if no locates are found.',
  })
  .input(
    z.object({
      page_token: z
        .string()
        .meta({ examples: ['eyJpZCI6IjU1MGU4NDAwLWUyOWItNDFkNC1hNzE2LTQ0NjY1NTQ0MDAwMCJ9Cg'] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(10000),
        )
        .default(1000)
        .exactOptional(),
      status: LocateStatusSchema.exactOptional(),
      symbol: z.string().exactOptional(),
      start: z.iso.date().exactOptional(),
      end: z.iso.date().exactOptional(),
    }),
  )
  .output(ListLocatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Locates = os
  .route({
    method: 'POST',
    path: '/v1/locates',
    tags: ['Locates'],
    summary: 'Create Locate',
    description:
      'Creates a locate request for a short sale. This endpoint is not available in paper trading.\n\n**Idempotency**: Reusing the same key with the same request returns the original\nlocate response. Reusing the same key with a different request returns HTTP 422.\n',
    successStatus: 201,
  })
  .input(CreateLocateRequestSchema)
  .output(LocateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1LocatesLocateId = os
  .route({
    method: 'GET',
    path: '/v1/locates/{locate_id}',
    tags: ['Locates'],
    summary: 'Get Locate',
    description: 'Returns a locate by ID. This endpoint is not available in paper trading.',
    successDescription: 'Returns the requested locate.',
  })
  .input(z.object({ locate_id: z.uuid() }))
  .output(LocateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1LocatesQuotes = os
  .route({
    method: 'GET',
    path: '/v1/locates/quotes',
    tags: ['Locates'],
    summary: 'Get Locate Quotes',
    description:
      'Returns locate availability and pricing for one or more symbols. This endpoint is not available in paper trading.',
    successDescription: 'Returns locate quotes for the requested symbols.',
  })
  .input(z.object({ symbols: z.string() }))
  .output(ListLocateQuotesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
