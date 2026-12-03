import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      page_token: v.optional(
        v.pipe(
          v.string(),
          v.metadata({
            examples: ['eyJpZCI6IjU1MGU4NDAwLWUyOWItNDFkNC1hNzE2LTQ0NjY1NTQ0MDAwMCJ9Cg'],
          }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(10000),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
      ),
      status: v.optional(LocateStatusSchema),
      symbol: v.optional(v.string()),
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      end: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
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
  .input(
    v.object({
      locate_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
  .input(v.object({ symbols: v.string() }))
  .output(ListLocateQuotesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
