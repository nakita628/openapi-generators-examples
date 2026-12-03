import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AttemptErrorCodesSchema,
  EventPaginatedResultSchema,
  EventStatusSchema,
  IgnoredEventPaginatedResultSchema,
  OperatorsSchema,
  RawBodySchema,
  RequestPaginatedResultSchema,
  RequestRejectionCauseSchema,
  RequestSchema,
  RetryRequestSchema,
} from '../components'

export const getRequests = os
  .route({
    method: 'GET',
    path: '/requests',
    tags: ['Requests'],
    summary: 'Get requests',
    successDescription: 'List of requests',
  })
  .input(
    z.object({
      id: z
        .union([
          z.string().max(255).meta({ description: 'Request ID' }),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(255).meta({ description: 'Request ID' })),
          ),
        ])
        .meta({ description: 'Filter by requests IDs' })
        .exactOptional(),
      status: z
        .enum(['accepted', 'rejected'])
        .meta({ description: 'Filter by status' })
        .exactOptional(),
      rejection_cause: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              RequestRejectionCauseSchema,
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(RequestRejectionCauseSchema),
              ),
            ])
            .nullable()
            .meta({ description: 'Filter by rejection cause' }),
        )
        .exactOptional(),
      source_id: z
        .union([
          z.string().max(255).meta({ description: 'Source ID' }),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(255).meta({ description: 'Source ID' })),
          ),
        ])
        .meta({ description: 'Filter by source IDs' })
        .exactOptional(),
      verified: z
        .stringbool()
        .meta({ description: 'Filter by verification status' })
        .exactOptional(),
      search_term: z
        .string()
        .min(3)
        .meta({
          description:
            'URL Encoded string of the value to match partially to the body, headers, parsed_query or path',
        })
        .exactOptional(),
      headers: z
        .union([z.string(), z.strictObject({})])
        .meta({ description: 'URL Encoded string of the JSON to match to the data headers' })
        .exactOptional(),
      body: z
        .union([z.string(), z.strictObject({})])
        .meta({ description: 'URL Encoded string of the JSON to match to the data body' })
        .exactOptional(),
      parsed_query: z
        .union([z.string(), z.strictObject({})])
        .meta({
          description:
            'URL Encoded string of the JSON to match to the parsed query (JSON representation of the query)',
        })
        .exactOptional(),
      path: z
        .string()
        .meta({ description: 'URL Encoded string of the value to match partially to the path' })
        .exactOptional(),
      ignored_count: z
        .union([
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          ),
          OperatorsSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(0),
              ),
            ),
          ),
        ])
        .meta({ description: 'Filter by count of ignored events' })
        .exactOptional(),
      events_count: z
        .union([
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          ),
          OperatorsSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(0),
              ),
            ),
          ),
        ])
        .meta({ description: 'Filter by count of events' })
        .exactOptional(),
      ingested_at: z
        .union([z.iso.datetime({ offset: true }), OperatorsSchema])
        .meta({ description: 'Filter by event ingested date' })
        .exactOptional(),
      bulk_retry_id: z
        .union([
          z.string().max(255),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(255)),
          ),
        ])
        .exactOptional(),
      include: z.literal('data').exactOptional(),
      order_by: z
        .enum(['ingested_at', 'created_at'])
        .meta({ description: 'Sort key' })
        .exactOptional(),
      dir: z.enum(['asc', 'desc']).meta({ description: 'Sort direction' }).exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(255),
        )
        .meta({ description: 'Result set size' })
        .exactOptional(),
      next: z
        .string()
        .max(255)
        .meta({ description: 'The ID to provide in the query to get the next set of results' })
        .exactOptional(),
      prev: z
        .string()
        .max(255)
        .meta({ description: 'The ID to provide in the query to get the previous set of results' })
        .exactOptional(),
    }),
  )
  .output(RequestPaginatedResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRequestsId = os
  .route({
    method: 'GET',
    path: '/requests/{id}',
    tags: ['Requests'],
    summary: 'Get a request',
    successDescription: 'A single request',
  })
  .input(z.object({ id: z.string().meta({ description: 'Request ID' }) }))
  .output(RequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRequestsIdRawBody = os
  .route({
    method: 'GET',
    path: '/requests/{id}/raw_body',
    tags: ['Requests'],
    summary: 'Get a request raw body data',
    successDescription: 'A request raw body data',
  })
  .input(z.object({ id: z.string().meta({ description: 'Request ID' }) }))
  .output(RawBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRequestsIdRetry = os
  .route({
    method: 'POST',
    path: '/requests/{id}/retry',
    tags: ['Requests'],
    summary: 'Retry a request',
    successDescription: 'Retry request operation result',
  })
  .input(
    z.object({
      id: z.string().meta({ description: 'Request ID' }),
      webhook_ids: z
        .array(z.string().max(255).meta({ description: 'Webhook ID' }))
        .meta({
          description:
            'Subset of webhook_ids to re-run the event logic on. Useful to retry only specific ignored_events',
        }),
    }),
  )
  .output(RetryRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRequestsIdEvents = os
  .route({
    method: 'GET',
    path: '/requests/{id}/events',
    tags: ['Requests'],
    summary: 'Get request events',
    successDescription: 'List of events',
  })
  .input(
    z.object({
      id: z.string().meta({ description: 'Request ID' }),
      status: z
        .union([
          EventStatusSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(EventStatusSchema),
          ),
        ])
        .meta({ description: 'Lifecyle status of the event' })
        .exactOptional(),
      webhook_id: z
        .union([
          z.string().max(255).meta({ description: 'Webhook ID' }),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(255).meta({ description: 'Webhook ID' })),
          ),
        ])
        .meta({ description: 'Filter by webhook connection IDs' })
        .exactOptional(),
      destination_id: z
        .union([
          z.string().max(255).meta({ description: 'Destination ID' }),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(255).meta({ description: 'Destination ID' })),
          ),
        ])
        .meta({ description: 'Filter by destination IDs' })
        .exactOptional(),
      source_id: z
        .union([
          z.string().max(255).meta({ description: 'Source ID' }),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(255).meta({ description: 'Source ID' })),
          ),
        ])
        .meta({ description: 'Filter by source IDs' })
        .exactOptional(),
      attempts: z
        .union([
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          ),
          OperatorsSchema,
        ])
        .meta({ description: 'Filter by number of attempts' })
        .exactOptional(),
      response_status: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(200).max(600),
              ),
              OperatorsSchema,
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(200).max(600),
                  ),
                ),
              ),
            ])
            .nullable()
            .meta({ description: 'Filter by HTTP response status code' }),
        )
        .exactOptional(),
      successful_at: z
        .union([z.iso.datetime({ offset: true }), OperatorsSchema])
        .nullable()
        .meta({ description: 'Filter by `successful_at` date using a date operator' })
        .exactOptional(),
      created_at: z
        .union([z.iso.datetime({ offset: true }), OperatorsSchema])
        .meta({ description: 'Filter by `created_at` date using a date operator' })
        .exactOptional(),
      error_code: z
        .union([
          AttemptErrorCodesSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(AttemptErrorCodesSchema),
          ),
        ])
        .meta({ description: 'Filter by error code code' })
        .exactOptional(),
      cli_id: z
        .union([
          z.string(),
          z.strictObject({
            any: z.stringbool().exactOptional(),
            all: z.stringbool().exactOptional(),
          }),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ])
        .nullable()
        .meta({ description: 'Filter by CLI IDs. `?[any]=true` operator for any CLI.' })
        .exactOptional(),
      last_attempt_at: z
        .union([z.iso.datetime({ offset: true }), OperatorsSchema])
        .nullable()
        .meta({ description: 'Filter by `last_attempt_at` date using a date operator' })
        .exactOptional(),
      search_term: z
        .string()
        .min(3)
        .meta({
          description:
            'URL Encoded string of the value to match partially to the body, headers, parsed_query or path',
        })
        .exactOptional(),
      headers: z
        .union([z.string(), z.strictObject({})])
        .meta({ description: 'URL Encoded string of the JSON to match to the data headers' })
        .exactOptional(),
      body: z
        .union([z.string(), z.strictObject({})])
        .meta({ description: 'URL Encoded string of the JSON to match to the data body' })
        .exactOptional(),
      parsed_query: z
        .union([z.string(), z.strictObject({})])
        .meta({
          description:
            'URL Encoded string of the JSON to match to the parsed query (JSON representation of the query)',
        })
        .exactOptional(),
      path: z
        .string()
        .meta({ description: 'URL Encoded string of the value to match partially to the path' })
        .exactOptional(),
      cli_user_id: z
        .union([
          z.string(),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ])
        .nullable()
        .exactOptional(),
      issue_id: z
        .union([
          z.string().max(255),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(255)),
          ),
        ])
        .exactOptional(),
      event_data_id: z
        .union([
          z.string().max(255),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(255)),
          ),
        ])
        .exactOptional(),
      bulk_retry_id: z
        .union([
          z.string().max(255),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(255)),
          ),
        ])
        .exactOptional(),
      include: z
        .literal('data')
        .meta({ description: 'Include the data object in the event model' })
        .exactOptional(),
      order_by: z
        .enum(['last_attempt_at', 'created_at'])
        .meta({ description: 'Sort key' })
        .exactOptional(),
      dir: z.enum(['asc', 'desc']).meta({ description: 'Sort direction' }).exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(255),
        )
        .meta({ description: 'Result set size' })
        .exactOptional(),
      next: z
        .string()
        .max(255)
        .meta({ description: 'The ID to provide in the query to get the next set of results' })
        .exactOptional(),
      prev: z
        .string()
        .max(255)
        .meta({ description: 'The ID to provide in the query to get the previous set of results' })
        .exactOptional(),
    }),
  )
  .output(EventPaginatedResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRequestsIdIgnoredEvents = os
  .route({
    method: 'GET',
    path: '/requests/{id}/ignored_events',
    tags: ['Requests'],
    summary: 'Get request ignored events',
    successDescription: 'List of ignored events',
  })
  .input(
    z.object({
      id: z.string().meta({ description: 'Request ID' }),
      order_by: z
        .union([
          z.literal('created_at'),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('created_at')).length(2),
          ),
        ])
        .meta({ description: 'Sort key(s)' })
        .exactOptional(),
      dir: z
        .union([
          z.enum(['asc', 'desc']),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['asc', 'desc'])).length(2),
          ),
        ])
        .meta({ description: 'Sort direction(s)' })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(255),
        )
        .meta({ description: 'Result set size' })
        .exactOptional(),
      next: z
        .string()
        .max(255)
        .meta({ description: 'The ID to provide in the query to get the next set of results' })
        .exactOptional(),
      prev: z
        .string()
        .max(255)
        .meta({ description: 'The ID to provide in the query to get the previous set of results' })
        .exactOptional(),
    }),
  )
  .output(IgnoredEventPaginatedResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
