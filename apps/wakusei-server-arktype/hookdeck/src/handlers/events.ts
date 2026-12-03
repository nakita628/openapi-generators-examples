import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
              .describe('Event ID'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  )
                  .describe('Event ID'),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by event IDs'),
      'status?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            EventStatusSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(EventStatusSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Lifecyle status of the event'),
      'webhook_id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
              .describe('Webhook ID'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  )
                  .describe('Webhook ID'),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by webhook connection IDs'),
      'destination_id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
              .describe('Destination ID'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  )
                  .describe('Destination ID'),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by destination IDs'),
      'source_id?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
              .describe('Source ID'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  )
                  .describe('Source ID'),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by source IDs'),
      'attempts?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 0'),
            OperatorsSchema,
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by number of attempts'),
      'response_status?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 200 & number.integer <= 600'),
              OperatorsSchema,
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 200 & number.integer <= 600'),
                ).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        )
          .or('null')
          .describe('Filter by HTTP response status code'),
      ),
      'successful_at?': type(
        type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or(OperatorsSchema),
      )
        .or('null')
        .describe('Filter by `successful_at` date using a date operator'),
      'created_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or(OperatorsSchema)
        .describe('Filter by `created_at` date using a date operator'),
      'error_code?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            AttemptErrorCodesSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(AttemptErrorCodesSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by error code code'),
      'cli_id?': type(
        type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type({
              'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              '+': 'reject',
            }),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      )
        .or('null')
        .describe('Filter by CLI IDs. `?[any]=true` operator for any CLI.'),
      'last_attempt_at?': type(
        type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or(OperatorsSchema),
      )
        .or('null')
        .describe('Filter by `last_attempt_at` date using a date operator'),
      'search_term?': type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .describe(
          'URL Encoded string of the value to match partially to the body, headers, parsed_query or path',
        ),
      'headers?': type('string')
        .or(type({ '+': 'reject' }))
        .describe('URL Encoded string of the JSON to match to the data headers'),
      'body?': type('string')
        .or(type({ '+': 'reject' }))
        .describe('URL Encoded string of the JSON to match to the data body'),
      'parsed_query?': type('string')
        .or(type({ '+': 'reject' }))
        .describe(
          'URL Encoded string of the JSON to match to the parsed query (JSON representation of the query)',
        ),
      'path?': type('string').describe(
        'URL Encoded string of the value to match partially to the path',
      ),
      'cli_user_id?': type(
        type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      ).or('null'),
      'issue_id?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
            ).array(),
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'event_data_id?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
            ).array(),
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'bulk_retry_id?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
            ).array(),
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'include?': type("'data'").describe('Include the data object in the event model'),
      'order_by?': type("'last_attempt_at' | 'created_at'").describe('Sort key'),
      'dir?': type("'asc' | 'desc'").describe('Sort direction'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 255')
        .describe('Result set size'),
      'next?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The ID to provide in the query to get the next set of results'),
      'prev?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The ID to provide in the query to get the previous set of results'),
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
  .input(type({ id: type('string').describe('Event ID') }))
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
  .input(type({ id: type('string').describe('Event ID') }))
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
  .input(type({ id: type('string').describe('Event ID') }))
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
  .input(type({ id: type('string').describe('Event ID') }))
  .output(EventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
