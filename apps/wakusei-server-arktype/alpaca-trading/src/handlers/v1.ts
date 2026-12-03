import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'page_token?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 10000'),
      'status?': LocateStatusSchema,
      'symbol?': type('string'),
      'start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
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
  .input(type({ locate_id: type('string.uuid') }))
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
  .input(type({ symbols: type('string') }))
  .output(ListLocateQuotesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
