import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AttemptErrorCodesSchema,
  EventPaginatedResultSchema,
  EventSchema,
  EventStatusSchema,
  OperatorsSchema,
  RawBodySchema,
  RetriedEventSchema,
} from '../components'

export const getEvents = os
  .route({
    method: 'GET',
    path: '/events',
    tags: ['Events'],
    summary: 'Get events',
    successDescription: 'List of events',
  })
  .input(
    z.object({
      id: z
        .union([
          z.string().max(255).meta({ description: 'Event ID' }),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(255).meta({ description: 'Event ID' })),
          ),
        ])
        .meta({ description: 'Filter by event IDs' })
        .exactOptional(),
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

export const getEventsId = os
  .route({
    method: 'GET',
    path: '/events/{id}',
    tags: ['Events'],
    summary: 'Get an event',
    successDescription: 'A single event',
  })
  .input(z.object({ id: z.string().meta({ description: 'Event ID' }) }))
  .output(EventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsIdRawBody = os
  .route({
    method: 'GET',
    path: '/events/{id}/raw_body',
    tags: ['Events'],
    summary: 'Get a event raw body data',
    successDescription: 'A request raw body data',
  })
  .input(z.object({ id: z.string().meta({ description: 'Event ID' }) }))
  .output(RawBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEventsIdRetry = os
  .route({
    method: 'POST',
    path: '/events/{id}/retry',
    tags: ['Events'],
    summary: 'Retry an event',
    successDescription: 'Retried event with event attempt',
  })
  .input(z.object({ id: z.string().meta({ description: 'Event ID' }) }))
  .output(RetriedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEventsIdMute = os
  .route({
    method: 'PUT',
    path: '/events/{id}/mute',
    tags: ['Events'],
    summary: 'Mute an event',
    successDescription: 'A single event',
  })
  .input(z.object({ id: z.string().meta({ description: 'Event ID' }) }))
  .output(EventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
