import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DestinationAuthMethodConfigSchema,
  DestinationHTTPMethodSchema,
  DestinationPaginatedResultSchema,
  DestinationSchema,
  OperatorsSchema,
} from '../components'

export const getDestinations = os
  .route({
    method: 'GET',
    path: '/destinations',
    tags: ['Destinations'],
    summary: 'Get destinations',
    successDescription: 'List of destinations',
  })
  .input(
    type({
      'id?': type('unknown')
        .pipe((data, ctx) => {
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
        })
        .describe('Filter by destination IDs'),
      'name?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .and(/^[A-z0-9-_]+$/)
              .narrow(
                (data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'),
              ),
            OperatorsSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type('string')
                  .and(/^[A-z0-9-_]+$/)
                  .narrow(
                    (data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'),
                  ),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('The destination name'),
      'disabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Include disabled resources in the response'),
      'disabled_at?': type(
        type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
      )
        .or(OperatorsSchema)
        .describe('Date the destination was disabled'),
      'url?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string.url'),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.url[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('HTTP endpoint of the destination'),
      'cli_path?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string').narrow(
              (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
            ),
            type({
              'any?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              '+': 'reject',
            }),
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
        })
        .describe('Path for the CLI destination'),
      'order_by?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type("'created_at'"),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type("'created_at'[]").and(type('unknown[] == 2')),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Sort key(s)'),
      'dir?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type("'asc' | 'desc'"),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type("'asc' | 'desc'").array()).and(type('unknown[] == 2')),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Sort direction(s)'),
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
  .output(DestinationPaginatedResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDestinations = os
  .route({
    method: 'POST',
    path: '/destinations',
    tags: ['Destinations'],
    summary: 'Create a destination',
    successDescription: 'A single destination',
  })
  .input(
    type({
      name: type('string')
        .and(/^[A-z0-9-_]+$/)
        .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'))
        .describe('Name for the destination'),
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
        ),
      )
        .or('null')
        .describe('Description for the destination'),
      'url?': type('string.url | null').describe('Endpoint of the destination'),
      'cli_path?': type('string | null').describe('Path for the CLI destination'),
      'rate_limit?': type('number.integer | null').describe(
        'Limit of events to receive per period. Refered as Delivery Rate limit in the dashboard and documentation.',
      ),
      'rate_limit_period?': type("'second' | 'minute' | 'hour' | 'concurrent' | null").describe(
        'Period to rate limit events by. Refered as Delivery Rate period in the dashboard and documentation.',
      ),
      'http_method?': DestinationHTTPMethodSchema,
      'auth_method?': DestinationAuthMethodConfigSchema,
      'path_forwarding_disabled?': 'boolean',
      '+': 'reject',
    }),
  )
  .output(DestinationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDestinations = os
  .route({
    method: 'PUT',
    path: '/destinations',
    tags: ['Destinations'],
    summary: 'Update or create a destination',
    successDescription: 'A single destination',
  })
  .input(
    type({
      name: type('string')
        .and(/^[A-z0-9-_]+$/)
        .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'))
        .describe('Name for the destination'),
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
        ),
      )
        .or('null')
        .describe('Description for the destination'),
      'url?': type('string.url | null').describe('Endpoint of the destination'),
      'cli_path?': type('string | null').describe('Path for the CLI destination'),
      'rate_limit?': type('number.integer | null').describe(
        'Limit of events to receive per period. Refered as Delivery Rate limit in the dashboard and documentation.',
      ),
      'rate_limit_period?': type("'second' | 'minute' | 'hour' | 'concurrent' | null").describe(
        'Period to rate limit events by. Refered as Delivery Rate period in the dashboard and documentation.',
      ),
      'http_method?': DestinationHTTPMethodSchema,
      'auth_method?': DestinationAuthMethodConfigSchema,
      'path_forwarding_disabled?': 'boolean',
      '+': 'reject',
    }),
  )
  .output(DestinationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDestinationsId = os
  .route({
    method: 'GET',
    path: '/destinations/{id}',
    tags: ['Destinations'],
    summary: 'Get a destination',
    successDescription: 'A single destination',
  })
  .input(type({ id: type('string').describe('Destination ID') }))
  .output(DestinationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDestinationsId = os
  .route({
    method: 'PUT',
    path: '/destinations/{id}',
    tags: ['Destinations'],
    summary: 'Update a destination',
    successDescription: 'A single destination',
  })
  .input(
    type({
      id: type('string').describe('Destination ID'),
      'name?': type('string')
        .and(/^[A-z0-9-_]+$/)
        .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'))
        .describe('Name for the destination'),
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
        ),
      )
        .or('null')
        .describe('Description for the destination'),
      'url?': type('string.url | null').describe('Endpoint of the destination'),
      'cli_path?': type('string | null').describe('Path for the CLI destination'),
      'rate_limit?': type('number.integer | null').describe(
        'Limit of events to receive per period. Refered as Delivery Rate limit in the dashboard and documentation.',
      ),
      'rate_limit_period?': type("'second' | 'minute' | 'hour' | 'concurrent' | null").describe(
        'Period to rate limit events by. Refered as Delivery Rate period in the dashboard and documentation.',
      ),
      'http_method?': DestinationHTTPMethodSchema,
      'auth_method?': DestinationAuthMethodConfigSchema,
      'path_forwarding_disabled?': type('boolean'),
    }),
  )
  .output(DestinationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDestinationsId = os
  .route({
    method: 'DELETE',
    path: '/destinations/{id}',
    tags: ['Destinations'],
    summary: 'Delete a destination',
    successDescription: 'A single destination',
  })
  .input(type({ id: type('string') }))
  .output(type({ id: type('string').describe('ID of the destination'), '+': 'reject' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDestinationsIdDisable = os
  .route({
    method: 'PUT',
    path: '/destinations/{id}/disable',
    tags: ['Destinations'],
    summary: 'Disable a destination',
    successDescription: 'A single destination',
  })
  .input(type({ id: type('string').describe('Destination ID') }))
  .output(DestinationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDestinationsIdArchive = os
  .route({
    method: 'PUT',
    path: '/destinations/{id}/archive',
    tags: ['Destinations'],
    summary: 'Disable a destination',
    successDescription: 'A single destination',
  })
  .input(type({ id: type('string').describe('Destination ID') }))
  .output(DestinationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDestinationsIdEnable = os
  .route({
    method: 'PUT',
    path: '/destinations/{id}/enable',
    tags: ['Destinations'],
    summary: 'Enable a destination',
    successDescription: 'A single destination',
  })
  .input(type({ id: type('string').describe('Destination ID') }))
  .output(DestinationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDestinationsIdUnarchive = os
  .route({
    method: 'PUT',
    path: '/destinations/{id}/unarchive',
    tags: ['Destinations'],
    summary: 'Enable a destination',
    successDescription: 'A single destination',
  })
  .input(type({ id: type('string').describe('Destination ID') }))
  .output(DestinationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
