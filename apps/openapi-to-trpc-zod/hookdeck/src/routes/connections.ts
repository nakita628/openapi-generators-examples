import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const connectionsRouter = t.router({
  getConnections: t.procedure
    .input(
      z.object({
        id: z
          .union([z.string().max(255), z.array(z.string().max(255))])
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
            z.array(
              z
                .string()
                .regex(/^[A-z0-9-_]+$/)
                .max(155)
                .nullable(),
            ),
          ])
          .meta({ description: 'Filter by connection name' })
          .exactOptional(),
        destination_id: z
          .union([z.string().max(255), z.array(z.string().max(255))])
          .meta({ description: 'Filter by associated destination IDs' })
          .exactOptional(),
        source_id: z
          .union([z.string().max(255), z.array(z.string().max(255))])
          .meta({ description: 'Filter by associated source IDs' })
          .exactOptional(),
        disabled: z
          .boolean()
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
          ])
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
    .output(ConnectionPaginatedResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnections: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConnections: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsCount: t.procedure
    .input(
      z.object({
        destination_id: z
          .union([z.string().max(255), z.array(z.string().max(255))])
          .meta({ description: 'Filter by associated destination IDs' })
          .exactOptional(),
        source_id: z
          .union([z.string().max(255), z.array(z.string().max(255))])
          .meta({ description: 'Filter by associated source IDs' })
          .exactOptional(),
        disabled: z
          .boolean()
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConnectionsId: t.procedure
    .input(z.object({ id: z.string().meta({ description: 'Connection ID' }) }))
    .output(ConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectionsId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConnectionsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.strictObject({ id: z.string().meta({ description: 'ID of the connection' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectionsIdDisable: t.procedure
    .input(z.object({ id: z.string().meta({ description: 'Connection ID' }) }))
    .output(ConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectionsIdArchive: t.procedure
    .input(z.object({ id: z.string().meta({ description: 'Connection ID' }) }))
    .output(ConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectionsIdEnable: t.procedure
    .input(z.object({ id: z.string().meta({ description: 'Connection ID' }) }))
    .output(ConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectionsIdUnarchive: t.procedure
    .input(z.object({ id: z.string().meta({ description: 'Connection ID' }) }))
    .output(ConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectionsIdPause: t.procedure
    .input(z.object({ id: z.string().meta({ description: 'Connection ID' }) }))
    .output(ConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConnectionsIdUnpause: t.procedure
    .input(z.object({ id: z.string().meta({ description: 'Connection ID' }) }))
    .output(ConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
