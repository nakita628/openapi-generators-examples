import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      id: z
        .union([
          z.string().max(255),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(255)),
          ),
        ])
        .meta({ description: 'Filter by connection IDs' })
        .exactOptional(),
      name: z
        .union([
          z
            .string()
            .regex(/^[A-z0-9-_]+$/)
            .max(155)
            .nullable(),
          OperatorsSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^[A-z0-9-_]+$/)
                .max(155)
                .nullable(),
            ),
          ),
        ])
        .meta({ description: 'Filter by connection name' })
        .exactOptional(),
      destination_id: z
        .union([
          z.string().max(255),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(255)),
          ),
        ])
        .meta({ description: 'Filter by associated destination IDs' })
        .exactOptional(),
      source_id: z
        .union([
          z.string().max(255),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(255)),
          ),
        ])
        .meta({ description: 'Filter by associated source IDs' })
        .exactOptional(),
      disabled: z
        .stringbool()
        .meta({ description: 'Include disabled resources in the response' })
        .exactOptional(),
      disabled_at: z
        .union([z.iso.datetime({ offset: true }).nullable(), OperatorsSchema])
        .meta({ description: 'Date the connection was disabled' })
        .exactOptional(),
      full_name: z
        .string()
        .regex(/^[a-z0-9-_>\s]+$/)
        .max(155)
        .meta({
          description:
            'Fuzzy match the concatenated source and connection name. The source name and connection name must be separated by " -> "',
        })
        .exactOptional(),
      paused_at: z
        .union([z.iso.datetime({ offset: true }).nullable(), OperatorsSchema])
        .meta({ description: 'Date the connection was paused' })
        .exactOptional(),
      order_by: z
        .union([
          z.enum([
            'created_at',
            'updated_at',
            'sources.updated_at',
            'sources.created_at',
            'destinations.updated_at',
            'destinations.created_at',
          ]),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'created_at',
                  'updated_at',
                  'sources.updated_at',
                  'sources.created_at',
                  'destinations.updated_at',
                  'destinations.created_at',
                ]),
              )
              .length(2),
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
    z.strictObject({
      name: z
        .string()
        .regex(/^[A-z0-9-_]+$/)
        .max(155)
        .nullable()
        .meta({ description: 'A unique name of the connection for the source' })
        .exactOptional(),
      description: z
        .string()
        .max(500)
        .nullable()
        .meta({ description: 'Description for the connection' })
        .exactOptional(),
      destination_id: z
        .string()
        .max(255)
        .nullable()
        .meta({ description: 'ID of a destination to bind to the connection' })
        .exactOptional(),
      source_id: z
        .string()
        .max(255)
        .nullable()
        .meta({ description: 'ID of a source to bind to the connection' })
        .exactOptional(),
      destination: z
        .strictObject({
          name: z
            .string()
            .regex(/^[A-z0-9-_]+$/)
            .max(155)
            .meta({ description: 'Name for the destination' }),
          description: z
            .string()
            .max(500)
            .nullable()
            .meta({ description: 'Description for the destination' })
            .exactOptional(),
          url: z
            .url()
            .nullable()
            .meta({ description: 'Endpoint of the destination' })
            .exactOptional(),
          cli_path: z
            .string()
            .nullable()
            .meta({ description: 'Path for the CLI destination' })
            .exactOptional(),
          rate_limit: z
            .int()
            .nullable()
            .meta({
              description:
                'Limit of events to receive per period. Refered as Delivery Rate limit in the dashboard and documentation.',
            })
            .exactOptional(),
          rate_limit_period: z
            .enum(['second', 'minute', 'hour', 'concurrent'])
            .nullable()
            .meta({
              description:
                'Period to rate limit events by. Refered as Delivery Rate period in the dashboard and documentation.',
            })
            .exactOptional(),
          http_method: DestinationHTTPMethodSchema.exactOptional(),
          auth_method: DestinationAuthMethodConfigSchema.exactOptional(),
          path_forwarding_disabled: z.boolean().exactOptional(),
        })
        .meta({ description: 'Destination input object' })
        .exactOptional(),
      source: z
        .strictObject({
          name: z
            .string()
            .regex(/^[A-z0-9-_]+$/)
            .max(155)
            .meta({ description: 'A unique name for the source' }),
          description: z
            .string()
            .max(500)
            .nullable()
            .meta({ description: 'Description for the source' })
            .exactOptional(),
          allowed_http_methods: SourceAllowedHTTPMethodSchema.exactOptional(),
          custom_response: SourceCustomResponseSchema.exactOptional(),
          verification: VerificationConfigSchema.exactOptional(),
        })
        .meta({ description: 'Source input object' })
        .exactOptional(),
      rules: z.array(RuleSchema).exactOptional(),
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
    z.strictObject({
      name: z
        .string()
        .regex(/^[A-z0-9-_]+$/)
        .max(155)
        .nullable()
        .meta({ description: 'A unique name of the connection for the source' })
        .exactOptional(),
      description: z
        .string()
        .max(500)
        .nullable()
        .meta({ description: 'Description for the connection' })
        .exactOptional(),
      destination_id: z
        .string()
        .max(255)
        .nullable()
        .meta({ description: 'ID of a destination to bind to the connection' })
        .exactOptional(),
      source_id: z
        .string()
        .max(255)
        .nullable()
        .meta({ description: 'ID of a source to bind to the connection' })
        .exactOptional(),
      destination: z
        .strictObject({
          name: z
            .string()
            .regex(/^[A-z0-9-_]+$/)
            .max(155)
            .meta({ description: 'Name for the destination' }),
          description: z
            .string()
            .max(500)
            .nullable()
            .meta({ description: 'Description for the destination' })
            .exactOptional(),
          url: z
            .url()
            .nullable()
            .meta({ description: 'Endpoint of the destination' })
            .exactOptional(),
          cli_path: z
            .string()
            .nullable()
            .meta({ description: 'Path for the CLI destination' })
            .exactOptional(),
          rate_limit: z
            .int()
            .nullable()
            .meta({
              description:
                'Limit of events to receive per period. Refered as Delivery Rate limit in the dashboard and documentation.',
            })
            .exactOptional(),
          rate_limit_period: z
            .enum(['second', 'minute', 'hour', 'concurrent'])
            .nullable()
            .meta({
              description:
                'Period to rate limit events by. Refered as Delivery Rate period in the dashboard and documentation.',
            })
            .exactOptional(),
          http_method: DestinationHTTPMethodSchema.exactOptional(),
          auth_method: DestinationAuthMethodConfigSchema.exactOptional(),
          path_forwarding_disabled: z.boolean().exactOptional(),
        })
        .meta({ description: 'Destination input object' })
        .exactOptional(),
      source: z
        .strictObject({
          name: z
            .string()
            .regex(/^[A-z0-9-_]+$/)
            .max(155)
            .meta({ description: 'A unique name for the source' }),
          description: z
            .string()
            .max(500)
            .nullable()
            .meta({ description: 'Description for the source' })
            .exactOptional(),
          allowed_http_methods: SourceAllowedHTTPMethodSchema.exactOptional(),
          custom_response: SourceCustomResponseSchema.exactOptional(),
          verification: VerificationConfigSchema.exactOptional(),
        })
        .meta({ description: 'Source input object' })
        .exactOptional(),
      rules: z.array(RuleSchema).exactOptional(),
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
    z.object({
      destination_id: z
        .union([
          z.string().max(255),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(255)),
          ),
        ])
        .meta({ description: 'Filter by associated destination IDs' })
        .exactOptional(),
      source_id: z
        .union([
          z.string().max(255),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(255)),
          ),
        ])
        .meta({ description: 'Filter by associated source IDs' })
        .exactOptional(),
      disabled: z
        .stringbool()
        .meta({ description: 'Include disabled resources in the response' })
        .exactOptional(),
      disabled_at: z
        .union([z.iso.datetime({ offset: true }).nullable(), OperatorsSchema])
        .meta({ description: 'Date the connection was disabled' })
        .exactOptional(),
      paused_at: z
        .union([z.iso.datetime({ offset: true }).nullable(), OperatorsSchema])
        .meta({ description: 'Date the connection was paused' })
        .exactOptional(),
    }),
  )
  .output(z.strictObject({ count: z.float32().meta({ description: 'Count of connections' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectionsId = os
  .route({
    method: 'GET',
    path: '/connections/{id}',
    tags: ['Connections'],
    summary: 'Get a single connection',
    successDescription: 'A single connection',
  })
  .input(z.object({ id: z.string().meta({ description: 'Connection ID' }) }))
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
    z.object({
      id: z.string().meta({ description: 'Connection ID' }),
      name: z
        .string()
        .regex(/^[A-z0-9-_]+$/)
        .max(155)
        .nullable()
        .exactOptional(),
      description: z
        .string()
        .max(500)
        .nullable()
        .meta({ description: 'Description for the connection' })
        .exactOptional(),
      rules: z.array(RuleSchema).exactOptional(),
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
  .input(z.object({ id: z.string() }))
  .output(z.strictObject({ id: z.string().meta({ description: 'ID of the connection' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConnectionsIdDisable = os
  .route({
    method: 'PUT',
    path: '/connections/{id}/disable',
    tags: ['Connections'],
    summary: 'Disable a connection',
    successDescription: 'A single connection',
  })
  .input(z.object({ id: z.string().meta({ description: 'Connection ID' }) }))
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
  .input(z.object({ id: z.string().meta({ description: 'Connection ID' }) }))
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
  .input(z.object({ id: z.string().meta({ description: 'Connection ID' }) }))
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
  .input(z.object({ id: z.string().meta({ description: 'Connection ID' }) }))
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
  .input(z.object({ id: z.string().meta({ description: 'Connection ID' }) }))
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
  .input(z.object({ id: z.string().meta({ description: 'Connection ID' }) }))
  .output(ConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
