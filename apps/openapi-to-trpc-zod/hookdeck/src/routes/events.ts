import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEvents: t.procedure
    .input(
      z.object({
        id: z
          .union([
            z.string().max(255).meta({ description: 'Event ID' }),
            z.array(z.string().max(255).meta({ description: 'Event ID' })),
          ])
          .meta({ description: 'Filter by event IDs' })
          .exactOptional(),
        status: z
          .union([EventStatusSchema, z.array(EventStatusSchema)])
          .meta({ description: 'Lifecyle status of the event' })
          .exactOptional(),
        webhook_id: z
          .union([
            z.string().max(255).meta({ description: 'Webhook ID' }),
            z.array(z.string().max(255).meta({ description: 'Webhook ID' })),
          ])
          .meta({ description: 'Filter by webhook connection IDs' })
          .exactOptional(),
        destination_id: z
          .union([
            z.string().max(255).meta({ description: 'Destination ID' }),
            z.array(z.string().max(255).meta({ description: 'Destination ID' })),
          ])
          .meta({ description: 'Filter by destination IDs' })
          .exactOptional(),
        source_id: z
          .union([
            z.string().max(255).meta({ description: 'Source ID' }),
            z.array(z.string().max(255).meta({ description: 'Source ID' })),
          ])
          .meta({ description: 'Filter by source IDs' })
          .exactOptional(),
        attempts: z
          .union([z.int().min(0), OperatorsSchema])
          .meta({ description: 'Filter by number of attempts' })
          .exactOptional(),
        response_status: z
          .union([z.int().min(200).max(600), OperatorsSchema, z.array(z.int().min(200).max(600))])
          .nullable()
          .meta({ description: 'Filter by HTTP response status code' })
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
          .union([AttemptErrorCodesSchema, z.array(AttemptErrorCodesSchema)])
          .meta({ description: 'Filter by error code code' })
          .exactOptional(),
        cli_id: z
          .union([
            z.string(),
            z.strictObject({ any: z.boolean().exactOptional(), all: z.boolean().exactOptional() }),
            z.array(z.string()),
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
          .union([z.string(), z.array(z.string())])
          .nullable()
          .exactOptional(),
        issue_id: z.union([z.string().max(255), z.array(z.string().max(255))]).exactOptional(),
        event_data_id: z.union([z.string().max(255), z.array(z.string().max(255))]).exactOptional(),
        bulk_retry_id: z.union([z.string().max(255), z.array(z.string().max(255))]).exactOptional(),
        include: z
          .literal('data')
          .meta({ description: 'Include the data object in the event model' })
          .exactOptional(),
        order_by: z
          .enum(['last_attempt_at', 'created_at'])
          .meta({ description: 'Sort key' })
          .exactOptional(),
        dir: z.enum(['asc', 'desc']).meta({ description: 'Sort direction' }).exactOptional(),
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
    .output(EventPaginatedResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsId: t.procedure
    .input(z.object({ id: z.string().meta({ description: 'Event ID' }) }))
    .output(EventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsIdRawBody: t.procedure
    .input(z.object({ id: z.string().meta({ description: 'Event ID' }) }))
    .output(RawBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsIdRetry: t.procedure
    .input(z.object({ id: z.string().meta({ description: 'Event ID' }) }))
    .output(RetriedEventSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventsIdMute: t.procedure
    .input(z.object({ id: z.string().meta({ description: 'Event ID' }) }))
    .output(EventSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
