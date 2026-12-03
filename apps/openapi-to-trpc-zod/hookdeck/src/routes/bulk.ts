import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AttemptErrorCodesSchema,
  BatchOperationPaginatedResultSchema,
  BatchOperationSchema,
  EventStatusSchema,
  OperatorsSchema,
  RequestRejectionCauseSchema,
} from '../components'

const t = initTRPC.create()

export const bulkRouter = t.router({
  getBulkEventsRetry: t.procedure
    .input(
      z.object({
        cancelled_at: z
          .union([z.iso.datetime({ offset: true }).nullable(), OperatorsSchema])
          .meta({ description: 'Filter by date the bulk retry was cancelled' })
          .exactOptional(),
        completed_at: z
          .union([z.iso.datetime({ offset: true }).nullable(), OperatorsSchema])
          .meta({ description: 'Filter by date the bulk retry completed' })
          .exactOptional(),
        created_at: z
          .union([z.iso.datetime({ offset: true }).nullable(), OperatorsSchema])
          .meta({ description: 'Filter by date the bulk retry was created' })
          .exactOptional(),
        id: z
          .union([
            z.string().max(255).meta({ description: 'Bulk retry ID' }),
            z.array(z.string().max(255).meta({ description: 'Bulk retry ID' })),
          ])
          .meta({ description: 'Filter by bulk retry IDs' })
          .exactOptional(),
        query: z
          .strictObject({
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
              .union([
                z.int().min(200).max(600),
                OperatorsSchema,
                z.array(z.int().min(200).max(600)),
              ])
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
                z.strictObject({
                  any: z.boolean().exactOptional(),
                  all: z.boolean().exactOptional(),
                }),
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
              .meta({
                description: 'URL Encoded string of the value to match partially to the path',
              })
              .exactOptional(),
            cli_user_id: z
              .union([z.string(), z.array(z.string())])
              .nullable()
              .exactOptional(),
            issue_id: z.union([z.string().max(255), z.array(z.string().max(255))]).exactOptional(),
            event_data_id: z
              .union([z.string().max(255), z.array(z.string().max(255))])
              .exactOptional(),
            bulk_retry_id: z
              .union([z.string().max(255), z.array(z.string().max(255))])
              .exactOptional(),
          })
          .meta({
            description:
              'Filter for events to be included in the bulk retry, use query parameters of [Event](#events)',
          })
          .exactOptional(),
        query_partial_match: z
          .boolean()
          .meta({ description: 'Allow partial filter match on query property' })
          .exactOptional(),
        in_progress: z
          .boolean()
          .meta({ description: 'Indicates if the bulk retry is currently in progress' })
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
    .output(BatchOperationPaginatedResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBulkEventsRetry: t.procedure
    .input(
      z.strictObject({
        query: z
          .strictObject({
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
              .union([
                z.int().min(200).max(600),
                OperatorsSchema,
                z.array(z.int().min(200).max(600)),
              ])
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
                z.strictObject({
                  any: z.boolean().exactOptional(),
                  all: z.boolean().exactOptional(),
                }),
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
              .meta({
                description: 'URL Encoded string of the value to match partially to the path',
              })
              .exactOptional(),
            cli_user_id: z
              .union([z.string(), z.array(z.string())])
              .nullable()
              .exactOptional(),
            issue_id: z.union([z.string().max(255), z.array(z.string().max(255))]).exactOptional(),
            event_data_id: z
              .union([z.string().max(255), z.array(z.string().max(255))])
              .exactOptional(),
            bulk_retry_id: z
              .union([z.string().max(255), z.array(z.string().max(255))])
              .exactOptional(),
          })
          .meta({
            description: 'Filter properties for the events to be included in the bulk retry',
          })
          .exactOptional(),
      }),
    )
    .output(BatchOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBulkEventsRetryPlan: t.procedure
    .input(
      z.object({
        query: z
          .strictObject({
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
              .union([
                z.int().min(200).max(600),
                OperatorsSchema,
                z.array(z.int().min(200).max(600)),
              ])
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
                z.strictObject({
                  any: z.boolean().exactOptional(),
                  all: z.boolean().exactOptional(),
                }),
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
              .meta({
                description: 'URL Encoded string of the value to match partially to the path',
              })
              .exactOptional(),
            cli_user_id: z
              .union([z.string(), z.array(z.string())])
              .nullable()
              .exactOptional(),
            issue_id: z.union([z.string().max(255), z.array(z.string().max(255))]).exactOptional(),
            event_data_id: z
              .union([z.string().max(255), z.array(z.string().max(255))])
              .exactOptional(),
            bulk_retry_id: z
              .union([z.string().max(255), z.array(z.string().max(255))])
              .exactOptional(),
          })
          .meta({
            description: 'Filter properties for the events to be included in the bulk retry',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        estimated_batch: z
          .int()
          .nullable()
          .meta({ description: 'Number of batches required to complete the bulk retry' })
          .exactOptional(),
        estimated_count: z
          .int()
          .nullable()
          .meta({ description: 'Number of estimated events to be retried' })
          .exactOptional(),
        progress: z
          .float32()
          .nullable()
          .meta({ description: 'Progression of the batch operations, values 0 - 1' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBulkEventsRetryId: t.procedure
    .input(z.object({ id: z.string().meta({ description: 'Bulk retry ID' }) }))
    .output(BatchOperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBulkEventsRetryIdCancel: t.procedure
    .input(z.object({ id: z.string().meta({ description: 'Bulk retry ID' }) }))
    .output(BatchOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBulkIgnoredEventsRetry: t.procedure
    .input(
      z.object({
        cancelled_at: z
          .union([z.iso.datetime({ offset: true }).nullable(), OperatorsSchema])
          .meta({ description: 'Filter by date the bulk retry was cancelled' })
          .exactOptional(),
        completed_at: z
          .union([z.iso.datetime({ offset: true }).nullable(), OperatorsSchema])
          .meta({ description: 'Filter by date the bulk retry completed' })
          .exactOptional(),
        created_at: z
          .union([z.iso.datetime({ offset: true }).nullable(), OperatorsSchema])
          .meta({ description: 'Filter by date the bulk retry was created' })
          .exactOptional(),
        id: z
          .union([
            z.string().max(255).meta({ description: 'Bulk retry ID' }),
            z.array(z.string().max(255).meta({ description: 'Bulk retry ID' })),
          ])
          .meta({ description: 'Filter by bulk retry IDs' })
          .exactOptional(),
        query: z
          .strictObject({
            cause: z
              .union([z.string().max(255), z.array(z.string().max(255))])
              .meta({ description: 'The cause of the ignored event' })
              .exactOptional(),
            webhook_id: z
              .union([z.string().max(255), z.array(z.string().max(255))])
              .meta({ description: 'Connection ID of the ignored event' })
              .exactOptional(),
            transformation_id: z
              .string()
              .max(255)
              .meta({
                description:
                  'The associated transformation ID (only applicable to the cause `TRANSFORMATION_FAILED`)',
              })
              .exactOptional(),
          })
          .meta({ description: 'Filter by the bulk retry ignored event query object' })
          .exactOptional(),
        query_partial_match: z
          .boolean()
          .meta({ description: 'Allow partial filter match on query property' })
          .exactOptional(),
        in_progress: z
          .boolean()
          .meta({ description: 'Indicates if the bulk retry is currently in progress' })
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
    .output(BatchOperationPaginatedResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBulkIgnoredEventsRetry: t.procedure
    .input(
      z.strictObject({
        query: z
          .strictObject({
            cause: z
              .union([z.string().max(255), z.array(z.string().max(255))])
              .meta({ description: 'The cause of the ignored event' })
              .exactOptional(),
            webhook_id: z
              .union([z.string().max(255), z.array(z.string().max(255))])
              .meta({ description: 'Connection ID of the ignored event' })
              .exactOptional(),
            transformation_id: z
              .string()
              .max(255)
              .meta({
                description:
                  'The associated transformation ID (only applicable to the cause `TRANSFORMATION_FAILED`)',
              })
              .exactOptional(),
          })
          .meta({ description: 'Filter by the bulk retry ignored event query object' })
          .exactOptional(),
      }),
    )
    .output(BatchOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBulkIgnoredEventsRetryPlan: t.procedure
    .input(
      z.object({
        query: z
          .strictObject({
            cause: z
              .union([z.string().max(255), z.array(z.string().max(255))])
              .meta({ description: 'The cause of the ignored event' })
              .exactOptional(),
            webhook_id: z
              .union([z.string().max(255), z.array(z.string().max(255))])
              .meta({ description: 'Connection ID of the ignored event' })
              .exactOptional(),
            transformation_id: z
              .string()
              .max(255)
              .meta({
                description:
                  'The associated transformation ID (only applicable to the cause `TRANSFORMATION_FAILED`)',
              })
              .exactOptional(),
          })
          .meta({ description: 'Filter by the bulk retry ignored event query object' })
          .exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        estimated_batch: z
          .int()
          .nullable()
          .meta({ description: 'Number of batches required to complete the bulk retry' })
          .exactOptional(),
        estimated_count: z
          .int()
          .nullable()
          .meta({ description: 'Number of estimated events to be retried' })
          .exactOptional(),
        progress: z
          .float32()
          .nullable()
          .meta({ description: 'Progression of the batch operations, values 0 - 1' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBulkIgnoredEventsRetryId: t.procedure
    .input(z.object({ id: z.string().meta({ description: 'Bulk retry ID' }) }))
    .output(BatchOperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBulkIgnoredEventsRetryIdCancel: t.procedure
    .input(z.object({ id: z.string().meta({ description: 'Bulk retry ID' }) }))
    .output(BatchOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBulkRequestsRetry: t.procedure
    .input(
      z.object({
        cancelled_at: z
          .union([z.iso.datetime({ offset: true }).nullable(), OperatorsSchema])
          .meta({ description: 'Filter by date the bulk retry was cancelled' })
          .exactOptional(),
        completed_at: z
          .union([z.iso.datetime({ offset: true }).nullable(), OperatorsSchema])
          .meta({ description: 'Filter by date the bulk retry completed' })
          .exactOptional(),
        created_at: z
          .union([z.iso.datetime({ offset: true }).nullable(), OperatorsSchema])
          .meta({ description: 'Filter by date the bulk retry was created' })
          .exactOptional(),
        id: z
          .union([
            z.string().max(255).meta({ description: 'Bulk retry ID' }),
            z.array(z.string().max(255).meta({ description: 'Bulk retry ID' })),
          ])
          .meta({ description: 'Filter by bulk retry IDs' })
          .exactOptional(),
        in_progress: z
          .boolean()
          .meta({ description: 'Indicates if the bulk retry is currently in progress' })
          .exactOptional(),
        query: z
          .strictObject({
            id: z
              .union([
                z.string().max(255).meta({ description: 'Request ID' }),
                z.array(z.string().max(255).meta({ description: 'Request ID' })),
              ])
              .meta({ description: 'Filter by requests IDs' })
              .exactOptional(),
            status: z
              .enum(['accepted', 'rejected'])
              .meta({ description: 'Filter by status' })
              .exactOptional(),
            rejection_cause: z
              .union([RequestRejectionCauseSchema, z.array(RequestRejectionCauseSchema)])
              .nullable()
              .meta({ description: 'Filter by rejection cause' })
              .exactOptional(),
            source_id: z
              .union([
                z.string().max(255).meta({ description: 'Source ID' }),
                z.array(z.string().max(255).meta({ description: 'Source ID' })),
              ])
              .meta({ description: 'Filter by source IDs' })
              .exactOptional(),
            verified: z
              .boolean()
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
              .meta({
                description: 'URL Encoded string of the value to match partially to the path',
              })
              .exactOptional(),
            ignored_count: z
              .union([z.int().min(0), OperatorsSchema, z.array(z.int().min(0))])
              .meta({ description: 'Filter by count of ignored events' })
              .exactOptional(),
            events_count: z
              .union([z.int().min(0), OperatorsSchema, z.array(z.int().min(0))])
              .meta({ description: 'Filter by count of events' })
              .exactOptional(),
            ingested_at: z
              .union([z.iso.datetime({ offset: true }), OperatorsSchema])
              .meta({ description: 'Filter by event ingested date' })
              .exactOptional(),
            bulk_retry_id: z
              .union([z.string().max(255), z.array(z.string().max(255))])
              .exactOptional(),
            include: z.literal('data').exactOptional(),
            order_by: z
              .enum(['ingested_at', 'created_at'])
              .meta({ description: 'Sort key' })
              .exactOptional(),
            dir: z.enum(['asc', 'desc']).meta({ description: 'Sort direction' }).exactOptional(),
            limit: z.int().min(0).max(255).meta({ description: 'Result set size' }).exactOptional(),
            next: z
              .string()
              .max(255)
              .meta({
                description: 'The ID to provide in the query to get the next set of results',
              })
              .exactOptional(),
            prev: z
              .string()
              .max(255)
              .meta({
                description: 'The ID to provide in the query to get the previous set of results',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Filter properties for the events to be included in the bulk retry, use query parameters of [Requests](#requests)',
          })
          .exactOptional(),
        query_partial_match: z
          .boolean()
          .meta({ description: 'Allow partial filter match on query property' })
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
    .output(BatchOperationPaginatedResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBulkRequestsRetry: t.procedure
    .input(
      z.strictObject({
        query: z
          .strictObject({
            id: z
              .union([
                z.string().max(255).meta({ description: 'Request ID' }),
                z.array(z.string().max(255).meta({ description: 'Request ID' })),
              ])
              .meta({ description: 'Filter by requests IDs' })
              .exactOptional(),
            status: z
              .enum(['accepted', 'rejected'])
              .meta({ description: 'Filter by status' })
              .exactOptional(),
            rejection_cause: z
              .union([RequestRejectionCauseSchema, z.array(RequestRejectionCauseSchema)])
              .nullable()
              .meta({ description: 'Filter by rejection cause' })
              .exactOptional(),
            source_id: z
              .union([
                z.string().max(255).meta({ description: 'Source ID' }),
                z.array(z.string().max(255).meta({ description: 'Source ID' })),
              ])
              .meta({ description: 'Filter by source IDs' })
              .exactOptional(),
            verified: z
              .boolean()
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
              .meta({
                description: 'URL Encoded string of the value to match partially to the path',
              })
              .exactOptional(),
            ignored_count: z
              .union([z.int().min(0), OperatorsSchema, z.array(z.int().min(0))])
              .meta({ description: 'Filter by count of ignored events' })
              .exactOptional(),
            events_count: z
              .union([z.int().min(0), OperatorsSchema, z.array(z.int().min(0))])
              .meta({ description: 'Filter by count of events' })
              .exactOptional(),
            ingested_at: z
              .union([z.iso.datetime({ offset: true }), OperatorsSchema])
              .meta({ description: 'Filter by event ingested date' })
              .exactOptional(),
            bulk_retry_id: z
              .union([z.string().max(255), z.array(z.string().max(255))])
              .exactOptional(),
          })
          .meta({
            description:
              'Filter properties for the events to be included in the bulk retry, use query parameters of [Requests](#requests)',
          })
          .exactOptional(),
      }),
    )
    .output(BatchOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBulkRequestsRetryPlan: t.procedure
    .input(
      z.object({
        query: z
          .strictObject({
            id: z
              .union([
                z.string().max(255).meta({ description: 'Request ID' }),
                z.array(z.string().max(255).meta({ description: 'Request ID' })),
              ])
              .meta({ description: 'Filter by requests IDs' })
              .exactOptional(),
            status: z
              .enum(['accepted', 'rejected'])
              .meta({ description: 'Filter by status' })
              .exactOptional(),
            rejection_cause: z
              .union([RequestRejectionCauseSchema, z.array(RequestRejectionCauseSchema)])
              .nullable()
              .meta({ description: 'Filter by rejection cause' })
              .exactOptional(),
            source_id: z
              .union([
                z.string().max(255).meta({ description: 'Source ID' }),
                z.array(z.string().max(255).meta({ description: 'Source ID' })),
              ])
              .meta({ description: 'Filter by source IDs' })
              .exactOptional(),
            verified: z
              .boolean()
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
              .meta({
                description: 'URL Encoded string of the value to match partially to the path',
              })
              .exactOptional(),
            ignored_count: z
              .union([z.int().min(0), OperatorsSchema, z.array(z.int().min(0))])
              .meta({ description: 'Filter by count of ignored events' })
              .exactOptional(),
            events_count: z
              .union([z.int().min(0), OperatorsSchema, z.array(z.int().min(0))])
              .meta({ description: 'Filter by count of events' })
              .exactOptional(),
            ingested_at: z
              .union([z.iso.datetime({ offset: true }), OperatorsSchema])
              .meta({ description: 'Filter by event ingested date' })
              .exactOptional(),
            bulk_retry_id: z
              .union([z.string().max(255), z.array(z.string().max(255))])
              .exactOptional(),
          })
          .meta({
            description:
              'Filter properties for the events to be included in the bulk retry, use query parameters of [Requests](#requests)',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        estimated_batch: z
          .int()
          .nullable()
          .meta({ description: 'Number of batches required to complete the bulk retry' })
          .exactOptional(),
        estimated_count: z
          .int()
          .nullable()
          .meta({ description: 'Number of estimated events to be retried' })
          .exactOptional(),
        progress: z
          .float32()
          .nullable()
          .meta({ description: 'Progression of the batch operations, values 0 - 1' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBulkRequestsRetryId: t.procedure
    .input(z.object({ id: z.string().meta({ description: 'Bulk retry ID' }) }))
    .output(BatchOperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBulkRequestsRetryIdCancel: t.procedure
    .input(z.object({ id: z.string().meta({ description: 'Bulk retry ID' }) }))
    .output(BatchOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
