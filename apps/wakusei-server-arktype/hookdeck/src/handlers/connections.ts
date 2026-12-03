import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ConnectionPaginatedResultSchema,
  ConnectionSchema,
  DestinationAuthMethodConfigSchema,
  DestinationHTTPMethodSchema,
  OperatorsSchema,
  RuleSchema,
  SourceAllowedHTTPMethodSchema,
  SourceCustomResponseSchema,
  VerificationConfigSchema,
} from '../components'

export const getConnections = os
  .route({
    method: 'GET',
    path: '/connections',
    tags: ['Connections'],
    summary: 'Get connections',
    successDescription: 'List of connections',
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
        .describe('Filter by connection IDs'),
      'name?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              type('string')
                .and(/^[A-z0-9-_]+$/)
                .narrow(
                  (data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'),
                ),
            ).or('null'),
            OperatorsSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type(
                  type('string')
                    .and(/^[A-z0-9-_]+$/)
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 155 || ctx.mustBe('at most 155 characters'),
                    ),
                ).or('null'),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Filter by connection name'),
      'destination_id?': type('unknown')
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
        .describe('Filter by associated destination IDs'),
      'source_id?': type('unknown')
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
        .describe('Filter by associated source IDs'),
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
        .describe('Date the connection was disabled'),
      'full_name?': type('string')
        .and(/^[a-z0-9-_>\s]+$/)
        .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'))
        .describe(
          'Fuzzy match the concatenated source and connection name. The source name and connection name must be separated by " -> "',
        ),
      'paused_at?': type(
        type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
      )
        .or(OperatorsSchema)
        .describe('Date the connection was paused'),
      'order_by?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(
              "'created_at' | 'updated_at' | 'sources.updated_at' | 'sources.created_at' | 'destinations.updated_at' | 'destinations.created_at'",
            ),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type(
                  "'created_at' | 'updated_at' | 'sources.updated_at' | 'sources.created_at' | 'destinations.updated_at' | 'destinations.created_at'",
                ).array(),
              ).and(type('unknown[] == 2')),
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
  .output(ConnectionPaginatedResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConnections = os
  .route({
    method: 'POST',
    path: '/connections',
    tags: ['Connections'],
    summary: 'Create a connection',
    successDescription: 'A single connection',
  })
  .input(
    type({
      'name?': type(
        type('string')
          .and(/^[A-z0-9-_]+$/)
          .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters')),
      )
        .or('null')
        .describe('A unique name of the connection for the source'),
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
        ),
      )
        .or('null')
        .describe('Description for the connection'),
      'destination_id?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('ID of a destination to bind to the connection'),
      'source_id?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('ID of a source to bind to the connection'),
      'destination?': type({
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
      }).describe('Destination input object'),
      'source?': type({
        name: type('string')
          .and(/^[A-z0-9-_]+$/)
          .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'))
          .describe('A unique name for the source'),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
          ),
        )
          .or('null')
          .describe('Description for the source'),
        'allowed_http_methods?': SourceAllowedHTTPMethodSchema,
        'custom_response?': SourceCustomResponseSchema,
        'verification?': VerificationConfigSchema,
        '+': 'reject',
      }).describe('Source input object'),
      'rules?': type(RuleSchema).array(),
      '+': 'reject',
    }),
  )
  .output(ConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConnections = os
  .route({
    method: 'PUT',
    path: '/connections',
    tags: ['Connections'],
    summary: 'Update or create a connection',
    successDescription: 'A single connection',
  })
  .input(
    type({
      'name?': type(
        type('string')
          .and(/^[A-z0-9-_]+$/)
          .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters')),
      )
        .or('null')
        .describe('A unique name of the connection for the source'),
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
        ),
      )
        .or('null')
        .describe('Description for the connection'),
      'destination_id?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('ID of a destination to bind to the connection'),
      'source_id?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      )
        .or('null')
        .describe('ID of a source to bind to the connection'),
      'destination?': type({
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
      }).describe('Destination input object'),
      'source?': type({
        name: type('string')
          .and(/^[A-z0-9-_]+$/)
          .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'))
          .describe('A unique name for the source'),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
          ),
        )
          .or('null')
          .describe('Description for the source'),
        'allowed_http_methods?': SourceAllowedHTTPMethodSchema,
        'custom_response?': SourceCustomResponseSchema,
        'verification?': VerificationConfigSchema,
        '+': 'reject',
      }).describe('Source input object'),
      'rules?': type(RuleSchema).array(),
      '+': 'reject',
    }),
  )
  .output(ConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectionsCount = os
  .route({
    method: 'GET',
    path: '/connections/count',
    tags: ['Connections'],
    summary: 'Count connections',
    successDescription: 'Count of connections',
  })
  .input(
    type({
      'destination_id?': type('unknown')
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
        .describe('Filter by associated destination IDs'),
      'source_id?': type('unknown')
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
        .describe('Filter by associated source IDs'),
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
        .describe('Date the connection was disabled'),
      'paused_at?': type(
        type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
      )
        .or(OperatorsSchema)
        .describe('Date the connection was paused'),
    }),
  )
  .output(
    type({
      count: type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Count of connections'),
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectionsId = os
  .route({
    method: 'GET',
    path: '/connections/{id}',
    tags: ['Connections'],
    summary: 'Get a single connection',
    successDescription: 'A single connection',
  })
  .input(type({ id: type('string').describe('Connection ID') }))
  .output(ConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConnectionsId = os
  .route({
    method: 'PUT',
    path: '/connections/{id}',
    tags: ['Connections'],
    summary: 'Update a connection',
    successDescription: 'A single connection',
  })
  .input(
    type({
      id: type('string').describe('Connection ID'),
      'name?': type(
        type('string')
          .and(/^[A-z0-9-_]+$/)
          .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters')),
      ).or('null'),
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
        ),
      )
        .or('null')
        .describe('Description for the connection'),
      'rules?': type(RuleSchema).array(),
    }),
  )
  .output(ConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteConnectionsId = os
  .route({
    method: 'DELETE',
    path: '/connections/{id}',
    tags: ['Connections'],
    summary: 'Delete a connection',
    successDescription: 'A single connection',
  })
  .input(type({ id: type('string') }))
  .output(type({ id: type('string').describe('ID of the connection'), '+': 'reject' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConnectionsIdDisable = os
  .route({
    method: 'PUT',
    path: '/connections/{id}/disable',
    tags: ['Connections'],
    summary: 'Disable a connection',
    successDescription: 'A single connection',
  })
  .input(type({ id: type('string').describe('Connection ID') }))
  .output(ConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConnectionsIdArchive = os
  .route({
    method: 'PUT',
    path: '/connections/{id}/archive',
    tags: ['Connections'],
    summary: 'Disable a connection',
    successDescription: 'A single connection',
  })
  .input(type({ id: type('string').describe('Connection ID') }))
  .output(ConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConnectionsIdEnable = os
  .route({
    method: 'PUT',
    path: '/connections/{id}/enable',
    tags: ['Connections'],
    summary: 'Enable a connection',
    successDescription: 'A single connection',
  })
  .input(type({ id: type('string').describe('Connection ID') }))
  .output(ConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConnectionsIdUnarchive = os
  .route({
    method: 'PUT',
    path: '/connections/{id}/unarchive',
    tags: ['Connections'],
    summary: 'Enable a connection',
    successDescription: 'A single connection',
  })
  .input(type({ id: type('string').describe('Connection ID') }))
  .output(ConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConnectionsIdPause = os
  .route({
    method: 'PUT',
    path: '/connections/{id}/pause',
    tags: ['Connections'],
    summary: 'Pause a connection',
    successDescription: 'A single connection',
  })
  .input(type({ id: type('string').describe('Connection ID') }))
  .output(ConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConnectionsIdUnpause = os
  .route({
    method: 'PUT',
    path: '/connections/{id}/unpause',
    tags: ['Connections'],
    summary: 'Unpause a connection',
    successDescription: 'A single connection',
  })
  .input(type({ id: type('string').describe('Connection ID') }))
  .output(ConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
