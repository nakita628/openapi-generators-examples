import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DestinationAuthMethodConfigSchema,
  DestinationHTTPMethodSchema,
  DestinationPaginatedResultSchema,
  DestinationSchema,
  OperatorsSchema,
} from '../components'

const t = initTRPC.create()

export const destinationsRouter = t.router({
  getDestinations: t.procedure
    .input(
      z.object({
        id: z
          .union([z.string().max(255), z.array(z.string().max(255))])
          .meta({ description: 'Filter by destination IDs' })
          .exactOptional(),
        name: z
          .union([
            z
              .string()
              .regex(/^[A-z0-9-_]+$/)
              .max(155),
            OperatorsSchema,
            z.array(
              z
                .string()
                .regex(/^[A-z0-9-_]+$/)
                .max(155),
            ),
          ])
          .meta({ description: 'The destination name' })
          .exactOptional(),
        disabled: z
          .boolean()
          .meta({ description: 'Include disabled resources in the response' })
          .exactOptional(),
        disabled_at: z
          .union([z.iso.datetime({ offset: true }).nullable(), OperatorsSchema])
          .meta({ description: 'Date the destination was disabled' })
          .exactOptional(),
        url: z
          .union([z.url(), z.array(z.url())])
          .meta({ description: 'HTTP endpoint of the destination' })
          .exactOptional(),
        cli_path: z
          .union([
            z.string().max(255),
            z.strictObject({ any: z.boolean().exactOptional(), all: z.boolean().exactOptional() }),
            z.array(z.string().max(255)),
          ])
          .meta({ description: 'Path for the CLI destination' })
          .exactOptional(),
        order_by: z
          .union([z.literal('created_at'), z.array(z.literal('created_at')).length(2)])
          .meta({ description: 'Sort key(s)' })
          .exactOptional(),
        dir: z
          .union([z.enum(['asc', 'desc']), z.array(z.enum(['asc', 'desc'])).length(2)])
          .meta({ description: 'Sort direction(s)' })
          .exactOptional(),
        limit: z.int().min(0).max(255).meta({ description: 'Result set size' }).exactOptional(),
        next: z
          .string()
          .max(255)
          .meta({ description: 'The ID to provide in the query to get the next set of results' })
          .exactOptional(),
        prev: z
          .string()
          .max(255)
          .meta({
            description: 'The ID to provide in the query to get the previous set of results',
          })
          .exactOptional(),
      }),
    )
    .output(DestinationPaginatedResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDestinations: t.procedure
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
      }),
    )
    .output(DestinationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDestinations: t.procedure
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
      }),
    )
    .output(DestinationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDestinationsId: t.procedure
    .input(z.object({ id: z.string().meta({ description: 'Destination ID' }) }))
    .output(DestinationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDestinationsId: t.procedure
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
      }),
    )
    .output(DestinationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDestinationsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.strictObject({ id: z.string().meta({ description: 'ID of the destination' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDestinationsIdDisable: t.procedure
    .input(z.object({ id: z.string().meta({ description: 'Destination ID' }) }))
    .output(DestinationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDestinationsIdArchive: t.procedure
    .input(z.object({ id: z.string().meta({ description: 'Destination ID' }) }))
    .output(DestinationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDestinationsIdEnable: t.procedure
    .input(z.object({ id: z.string().meta({ description: 'Destination ID' }) }))
    .output(DestinationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDestinationsIdUnarchive: t.procedure
    .input(z.object({ id: z.string().meta({ description: 'Destination ID' }) }))
    .output(DestinationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
