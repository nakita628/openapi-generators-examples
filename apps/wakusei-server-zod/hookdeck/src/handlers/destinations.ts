import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      id: z
        .union([
          z.string().max(255),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(255)),
          ),
        ])
        .meta({ description: 'Filter by destination IDs' })
        .exactOptional(),
      name: z
        .union([
          z
            .string()
            .regex(/^[A-z0-9-_]+$/)
            .max(155),
          OperatorsSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^[A-z0-9-_]+$/)
                .max(155),
            ),
          ),
        ])
        .meta({ description: 'The destination name' })
        .exactOptional(),
      disabled: z
        .stringbool()
        .meta({ description: 'Include disabled resources in the response' })
        .exactOptional(),
      disabled_at: z
        .union([z.iso.datetime({ offset: true }).nullable(), OperatorsSchema])
        .meta({ description: 'Date the destination was disabled' })
        .exactOptional(),
      url: z
        .union([
          z.url(),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.url()),
          ),
        ])
        .meta({ description: 'HTTP endpoint of the destination' })
        .exactOptional(),
      cli_path: z
        .union([
          z.string().max(255),
          z.strictObject({
            any: z.stringbool().exactOptional(),
            all: z.stringbool().exactOptional(),
          }),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(255)),
          ),
        ])
        .meta({ description: 'Path for the CLI destination' })
        .exactOptional(),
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
    z.strictObject({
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
      url: z.url().nullable().meta({ description: 'Endpoint of the destination' }).exactOptional(),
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
    z.strictObject({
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
      url: z.url().nullable().meta({ description: 'Endpoint of the destination' }).exactOptional(),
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
  .input(z.object({ id: z.string().meta({ description: 'Destination ID' }) }))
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
    z.object({
      id: z.string().meta({ description: 'Destination ID' }),
      name: z
        .string()
        .regex(/^[A-z0-9-_]+$/)
        .max(155)
        .meta({ description: 'Name for the destination' })
        .exactOptional(),
      description: z
        .string()
        .max(500)
        .nullable()
        .meta({ description: 'Description for the destination' })
        .exactOptional(),
      url: z.url().nullable().meta({ description: 'Endpoint of the destination' }).exactOptional(),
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
  .input(z.object({ id: z.string() }))
  .output(z.strictObject({ id: z.string().meta({ description: 'ID of the destination' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDestinationsIdDisable = os
  .route({
    method: 'PUT',
    path: '/destinations/{id}/disable',
    tags: ['Destinations'],
    summary: 'Disable a destination',
    successDescription: 'A single destination',
  })
  .input(z.object({ id: z.string().meta({ description: 'Destination ID' }) }))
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
  .input(z.object({ id: z.string().meta({ description: 'Destination ID' }) }))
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
  .input(z.object({ id: z.string().meta({ description: 'Destination ID' }) }))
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
  .input(z.object({ id: z.string().meta({ description: 'Destination ID' }) }))
  .output(DestinationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
