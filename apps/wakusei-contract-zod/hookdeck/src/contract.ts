import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  APIKeyIntegrationConfigsSchema,
  AddCustomHostnameSchema,
  AttachedIntegrationToSourceSchema,
  AttemptErrorCodesSchema,
  BasicAuthIntegrationConfigsSchema,
  BatchOperationPaginatedResultSchema,
  BatchOperationSchema,
  BookmarkPaginatedResultSchema,
  BookmarkSchema,
  ConnectionPaginatedResultSchema,
  ConnectionSchema,
  DeleteCustomDomainSchemaSchema,
  DeletedBookmarkResponseSchema,
  DeletedIntegrationSchema,
  DeletedIssueTriggerResponseSchema,
  DestinationAuthMethodConfigSchema,
  DestinationHTTPMethodSchema,
  DestinationPaginatedResultSchema,
  DestinationSchema,
  DetachedIntegrationFromSourceSchema,
  EventArraySchema,
  EventAttemptPaginatedResultSchema,
  EventAttemptSchema,
  EventPaginatedResultSchema,
  EventSchema,
  EventStatusSchema,
  HMACIntegrationConfigsSchema,
  HandledAPIKeyIntegrationConfigsSchema,
  HandledHMACConfigsSchema,
  IgnoredEventPaginatedResultSchema,
  IntegrationFeatureSchema,
  IntegrationPaginatedResultSchema,
  IntegrationProviderSchema,
  IntegrationSchema,
  IssueCountSchema,
  IssueSchema,
  IssueTriggerBackpressureConfigsSchema,
  IssueTriggerChannelsSchema,
  IssueTriggerDeliveryConfigsSchema,
  IssueTriggerPaginatedResultSchema,
  IssueTriggerSchema,
  IssueTriggerTransformationConfigsSchema,
  IssueTypeSchema,
  IssueWithDataPaginatedResultSchema,
  IssueWithDataSchema,
  ListCustomDomainSchemaSchema,
  OperatorsSchema,
  RawBodySchema,
  RequestPaginatedResultSchema,
  RequestRejectionCauseSchema,
  RequestSchema,
  RetriedEventSchema,
  RetryRequestSchema,
  RuleSchema,
  ShopifyIntegrationConfigsSchema,
  SourceAllowedHTTPMethodSchema,
  SourceCustomResponseSchema,
  SourcePaginatedResultSchema,
  SourceSchema,
  ToggleWebhookNotificationsSchema,
  TopicsValueSchema,
  TransformationExecutionPaginatedResultSchema,
  TransformationExecutionSchema,
  TransformationExecutorOutputSchema,
  TransformationPaginatedResultSchema,
  TransformationSchema,
  VercelLogDrainsIntegrationConfigsSchema,
  VerificationConfigSchema,
} from './components'

export const contract = {
  getIssueTriggers: oc
    .route({
      method: 'GET',
      path: '/issue-triggers',
      tags: ['Issue Triggers'],
      summary: 'Get issue triggers',
      successDescription: 'List of issue triggers',
    })
    .input(
      z.object({
        name: z
          .string()
          .max(255)
          .meta({ description: 'Filter by issue trigger name' })
          .exactOptional(),
        type: z
          .union([
            IssueTypeSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(IssueTypeSchema),
            ),
          ])
          .exactOptional(),
        disabled_at: z
          .union([z.iso.datetime({ offset: true }).nullable(), OperatorsSchema])
          .meta({ description: 'Date when the issue trigger was disabled' })
          .exactOptional(),
        order_by: z
          .union([
            z.enum(['created_at', 'type']),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['created_at', 'type'])).length(2),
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
          .meta({
            description: 'The ID to provide in the query to get the previous set of results',
          })
          .exactOptional(),
      }),
    )
    .output(IssueTriggerPaginatedResultSchema),
  postIssueTriggers: oc
    .route({
      method: 'POST',
      path: '/issue-triggers',
      tags: ['Issue Triggers'],
      summary: 'Create an issue trigger',
      successDescription: 'A single issue trigger',
    })
    .input(
      z.strictObject({
        type: IssueTypeSchema,
        configs: z
          .union([
            IssueTriggerDeliveryConfigsSchema,
            IssueTriggerTransformationConfigsSchema,
            IssueTriggerBackpressureConfigsSchema,
          ])
          .meta({ description: 'Configuration object for the specific issue type selected' })
          .exactOptional(),
        channels: IssueTriggerChannelsSchema,
        name: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'Optional unique name to use as reference when using the API' })
          .exactOptional(),
      }),
    )
    .output(IssueTriggerSchema),
  putIssueTriggers: oc
    .route({
      method: 'PUT',
      path: '/issue-triggers',
      tags: ['Issue Triggers'],
      summary: 'Create or update an issue trigger',
      successDescription: 'A single issue trigger',
    })
    .input(
      z.strictObject({
        type: IssueTypeSchema,
        configs: z
          .union([
            IssueTriggerDeliveryConfigsSchema,
            IssueTriggerTransformationConfigsSchema,
            IssueTriggerBackpressureConfigsSchema,
          ])
          .meta({ description: 'Configuration object for the specific issue type selected' })
          .exactOptional(),
        channels: IssueTriggerChannelsSchema,
        name: z
          .string()
          .max(255)
          .meta({ description: 'Required unique name to use as reference when using the API' }),
      }),
    )
    .output(IssueTriggerSchema),
  getIssueTriggersId: oc
    .route({
      method: 'GET',
      path: '/issue-triggers/{id}',
      tags: ['Issue Triggers'],
      summary: 'Get a single issue trigger',
      successDescription: 'A single issue trigger',
    })
    .input(z.object({ id: z.string().meta({ description: 'Issue trigger ID' }) }))
    .output(IssueTriggerSchema),
  putIssueTriggersId: oc
    .route({
      method: 'PUT',
      path: '/issue-triggers/{id}',
      tags: ['Issue Triggers'],
      summary: 'Update an issue trigger',
      successDescription: 'A single issue trigger',
    })
    .input(
      z.object({
        id: z.string().meta({ description: 'Issue trigger ID' }),
        configs: z
          .union([
            IssueTriggerDeliveryConfigsSchema,
            IssueTriggerTransformationConfigsSchema,
            IssueTriggerBackpressureConfigsSchema,
          ])
          .meta({ description: 'Configuration object for the specific issue type selected' })
          .exactOptional(),
        channels: IssueTriggerChannelsSchema.exactOptional(),
        disabled_at: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Date when the issue trigger was disabled' })
          .exactOptional(),
        name: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'Optional unique name to use as reference when using the API' })
          .exactOptional(),
      }),
    )
    .output(IssueTriggerSchema),
  deleteIssueTriggersId: oc
    .route({
      method: 'DELETE',
      path: '/issue-triggers/{id}',
      tags: ['Issue Triggers'],
      summary: 'Delete an issue trigger',
      successDescription: "An object with deleted issue trigger's id",
    })
    .input(z.object({ id: z.string().meta({ description: 'Issue trigger ID' }) }))
    .output(DeletedIssueTriggerResponseSchema),
  putIssueTriggersIdDisable: oc
    .route({
      method: 'PUT',
      path: '/issue-triggers/{id}/disable',
      tags: ['Issue Triggers'],
      summary: 'Disable an issue trigger',
      successDescription: 'A single issue trigger',
    })
    .input(z.object({ id: z.string().meta({ description: 'Issue trigger ID' }) }))
    .output(IssueTriggerSchema),
  putIssueTriggersIdEnable: oc
    .route({
      method: 'PUT',
      path: '/issue-triggers/{id}/enable',
      tags: ['Issue Triggers'],
      summary: 'Enable an issue trigger',
      successDescription: 'A single issue trigger',
    })
    .input(z.object({ id: z.string().meta({ description: 'Issue trigger ID' }) }))
    .output(IssueTriggerSchema),
  getAttempts: oc
    .route({
      method: 'GET',
      path: '/attempts',
      tags: ['Attempts'],
      summary: 'Get attempts',
      successDescription: 'List of attempts',
    })
    .input(
      z.object({
        event_id: z
          .union([
            z.string().max(255).meta({ description: 'Event ID' }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().max(255).meta({ description: 'Event ID' })),
            ),
          ])
          .meta({ description: 'Event the attempt is associated with' })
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
          .meta({
            description: 'The ID to provide in the query to get the previous set of results',
          })
          .exactOptional(),
      }),
    )
    .output(EventAttemptPaginatedResultSchema),
  getAttemptsId: oc
    .route({
      method: 'GET',
      path: '/attempts/{id}',
      tags: ['Attempts'],
      summary: 'Get a single attempt',
      successDescription: 'A single attempt',
    })
    .input(z.object({ id: z.string().meta({ description: 'Attempt ID' }) }))
    .output(EventAttemptSchema),
  getBookmarks: oc
    .route({
      method: 'GET',
      path: '/bookmarks',
      tags: ['Bookmarks'],
      summary: 'Get bookmarks',
      successDescription: 'List of bookmarks',
    })
    .input(
      z.object({
        id: z
          .union([
            z.string().max(255).meta({ description: 'Bookmark ID' }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().max(255).meta({ description: 'Bookmark ID' })),
            ),
          ])
          .meta({ description: 'Filter by bookmark IDs' })
          .exactOptional(),
        name: z
          .union([
            z
              .string()
              .regex(/^[A-z0-9-_]+$/)
              .max(155)
              .meta({ description: 'Bookmark name' }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .string()
                  .regex(/^[A-z0-9-_]+$/)
                  .max(155)
                  .meta({ description: 'Bookmark name' }),
              ),
            ),
          ])
          .meta({ description: 'Filter by bookmark name' })
          .exactOptional(),
        webhook_id: z
          .union([
            z.string().max(255).meta({ description: 'Connection ID' }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().max(255).meta({ description: 'Connection ID' })),
            ),
          ])
          .meta({ description: 'Filter by associated connection ID' })
          .exactOptional(),
        event_data_id: z
          .union([
            z.string().max(255).meta({ description: 'Event Data ID' }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().max(255).meta({ description: 'Event Data ID' })),
            ),
          ])
          .meta({ description: 'Filter by associated event data ID' })
          .exactOptional(),
        label: z
          .union([
            z.string().max(255).meta({ description: 'Bookmark label' }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().max(255).meta({ description: 'Bookmark label' })),
            ),
          ])
          .meta({ description: 'Filter by label' })
          .exactOptional(),
        last_used_at: z
          .union([
            z.iso.datetime({ offset: true }).nullable().meta({ description: 'Last used date' }),
            OperatorsSchema,
          ])
          .meta({ description: 'Filter by last used date' })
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
          .meta({
            description: 'The ID to provide in the query to get the previous set of results',
          })
          .exactOptional(),
      }),
    )
    .output(BookmarkPaginatedResultSchema),
  postBookmarks: oc
    .route({
      method: 'POST',
      path: '/bookmarks',
      tags: ['Bookmarks'],
      summary: 'Create a bookmark',
      successDescription: 'A single bookmark',
    })
    .input(
      z.strictObject({
        event_data_id: z
          .string()
          .max(255)
          .meta({ description: 'ID of the event data to bookmark' }),
        webhook_id: z.string().max(255).meta({ description: 'ID of the associated connection' }),
        label: z.string().max(255).meta({ description: 'Descriptive name of the bookmark' }),
        name: z
          .string()
          .regex(/^[A-z0-9-_]+$/)
          .max(155)
          .meta({ description: 'A unique, human-friendly name for the bookmark' })
          .exactOptional(),
      }),
    )
    .output(BookmarkSchema),
  getBookmarksId: oc
    .route({
      method: 'GET',
      path: '/bookmarks/{id}',
      tags: ['Bookmarks'],
      summary: 'Get a single bookmark',
      successDescription: 'A single bookmark',
    })
    .input(z.object({ id: z.string().meta({ description: 'Bookmark ID' }) }))
    .output(BookmarkSchema),
  putBookmarksId: oc
    .route({
      method: 'PUT',
      path: '/bookmarks/{id}',
      tags: ['Bookmarks'],
      summary: 'Update a bookmark',
      successDescription: 'A single bookmark',
    })
    .input(
      z.object({
        id: z.string().meta({ description: 'Bookmark ID' }),
        event_data_id: z
          .string()
          .max(255)
          .meta({ description: 'ID of the event data to bookmark' })
          .exactOptional(),
        webhook_id: z
          .string()
          .max(255)
          .meta({ description: 'ID of the associated connection' })
          .exactOptional(),
        label: z
          .string()
          .max(255)
          .meta({ description: 'Descriptive name of the bookmark' })
          .exactOptional(),
        name: z
          .string()
          .regex(/^[A-z0-9-_]+$/)
          .max(155)
          .meta({ description: 'A unique, human-friendly name for the bookmark' })
          .exactOptional(),
      }),
    )
    .output(BookmarkSchema),
  deleteBookmarksId: oc
    .route({
      method: 'DELETE',
      path: '/bookmarks/{id}',
      tags: ['Bookmarks'],
      summary: 'Delete a bookmark',
      successDescription: "An object with deleted bookmark's id",
    })
    .input(z.object({ id: z.string().meta({ description: 'Bookmark ID' }) }))
    .output(DeletedBookmarkResponseSchema),
  getBookmarksIdRawBody: oc
    .route({
      method: 'GET',
      path: '/bookmarks/{id}/raw_body',
      tags: ['Bookmarks'],
      summary: 'Get a bookmark raw body data',
      successDescription: 'A request raw body data',
    })
    .input(z.object({ id: z.string().meta({ description: 'Bookmark ID' }) }))
    .output(RawBodySchema),
  postBookmarksIdTrigger: oc
    .route({
      method: 'POST',
      path: '/bookmarks/{id}/trigger',
      tags: ['Bookmarks'],
      summary: 'Trigger a bookmark',
      successDescription: 'Array of created events',
    })
    .input(
      z.object({
        id: z.string().meta({ description: 'Bookmark ID' }),
        target: z.enum(['http', 'cli']).meta({ description: 'Bookmark target' }).exactOptional(),
      }),
    )
    .output(EventArraySchema),
  getDestinations: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
          .meta({
            description: 'The ID to provide in the query to get the previous set of results',
          })
          .exactOptional(),
      }),
    )
    .output(DestinationPaginatedResultSchema),
  postDestinations: oc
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
    .output(DestinationSchema),
  putDestinations: oc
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
    .output(DestinationSchema),
  getDestinationsId: oc
    .route({
      method: 'GET',
      path: '/destinations/{id}',
      tags: ['Destinations'],
      summary: 'Get a destination',
      successDescription: 'A single destination',
    })
    .input(z.object({ id: z.string().meta({ description: 'Destination ID' }) }))
    .output(DestinationSchema),
  putDestinationsId: oc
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
    .output(DestinationSchema),
  deleteDestinationsId: oc
    .route({
      method: 'DELETE',
      path: '/destinations/{id}',
      tags: ['Destinations'],
      summary: 'Delete a destination',
      successDescription: 'A single destination',
    })
    .input(z.object({ id: z.string() }))
    .output(z.strictObject({ id: z.string().meta({ description: 'ID of the destination' }) })),
  putDestinationsIdDisable: oc
    .route({
      method: 'PUT',
      path: '/destinations/{id}/disable',
      tags: ['Destinations'],
      summary: 'Disable a destination',
      successDescription: 'A single destination',
    })
    .input(z.object({ id: z.string().meta({ description: 'Destination ID' }) }))
    .output(DestinationSchema),
  putDestinationsIdArchive: oc
    .route({
      method: 'PUT',
      path: '/destinations/{id}/archive',
      tags: ['Destinations'],
      summary: 'Disable a destination',
      successDescription: 'A single destination',
    })
    .input(z.object({ id: z.string().meta({ description: 'Destination ID' }) }))
    .output(DestinationSchema),
  putDestinationsIdEnable: oc
    .route({
      method: 'PUT',
      path: '/destinations/{id}/enable',
      tags: ['Destinations'],
      summary: 'Enable a destination',
      successDescription: 'A single destination',
    })
    .input(z.object({ id: z.string().meta({ description: 'Destination ID' }) }))
    .output(DestinationSchema),
  putDestinationsIdUnarchive: oc
    .route({
      method: 'PUT',
      path: '/destinations/{id}/unarchive',
      tags: ['Destinations'],
      summary: 'Enable a destination',
      successDescription: 'A single destination',
    })
    .input(z.object({ id: z.string().meta({ description: 'Destination ID' }) }))
    .output(DestinationSchema),
  getBulkEventsRetry: oc
    .route({
      method: 'GET',
      path: '/bulk/events/retry',
      tags: ['Bulk retry events'],
      summary: 'Get events bulk retries',
      successDescription: 'List of events bulk retries',
    })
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
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().max(255).meta({ description: 'Bulk retry ID' })),
            ),
          ])
          .meta({ description: 'Filter by bulk retry IDs' })
          .exactOptional(),
        query: z
          .strictObject({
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
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(200).max(600),
                    ),
                    OperatorsSchema,
                    z.preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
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
              .meta({
                description: 'URL Encoded string of the value to match partially to the path',
              })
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
          })
          .meta({
            description:
              'Filter for events to be included in the bulk retry, use query parameters of [Event](#events)',
          })
          .exactOptional(),
        query_partial_match: z
          .stringbool()
          .meta({ description: 'Allow partial filter match on query property' })
          .exactOptional(),
        in_progress: z
          .stringbool()
          .meta({ description: 'Indicates if the bulk retry is currently in progress' })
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
          .meta({
            description: 'The ID to provide in the query to get the previous set of results',
          })
          .exactOptional(),
      }),
    )
    .output(BatchOperationPaginatedResultSchema),
  postBulkEventsRetry: oc
    .route({
      method: 'POST',
      path: '/bulk/events/retry',
      tags: ['Bulk retry events'],
      summary: 'Create an events bulk retry',
      successDescription: 'A single events bulk retry',
    })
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
    .output(BatchOperationSchema),
  getBulkEventsRetryPlan: oc
    .route({
      method: 'GET',
      path: '/bulk/events/retry/plan',
      tags: ['Bulk retry events'],
      summary: 'Generate an events bulk retry plan',
      successDescription: 'Events bulk retry plan',
    })
    .input(
      z.object({
        query: z
          .strictObject({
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
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(200).max(600),
                    ),
                    OperatorsSchema,
                    z.preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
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
              .meta({
                description: 'URL Encoded string of the value to match partially to the path',
              })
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
    ),
  getBulkEventsRetryId: oc
    .route({
      method: 'GET',
      path: '/bulk/events/retry/{id}',
      tags: ['Bulk retry events'],
      summary: 'Get an events bulk retry',
      successDescription: 'A single events bulk retry',
    })
    .input(z.object({ id: z.string().meta({ description: 'Bulk retry ID' }) }))
    .output(BatchOperationSchema),
  postBulkEventsRetryIdCancel: oc
    .route({
      method: 'POST',
      path: '/bulk/events/retry/{id}/cancel',
      tags: ['Bulk retry events'],
      summary: 'Cancel an events bulk retry',
      successDescription: 'A single events bulk retry',
    })
    .input(z.object({ id: z.string().meta({ description: 'Bulk retry ID' }) }))
    .output(BatchOperationSchema),
  getEvents: oc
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
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
          .meta({
            description: 'The ID to provide in the query to get the previous set of results',
          })
          .exactOptional(),
      }),
    )
    .output(EventPaginatedResultSchema),
  getEventsId: oc
    .route({
      method: 'GET',
      path: '/events/{id}',
      tags: ['Events'],
      summary: 'Get an event',
      successDescription: 'A single event',
    })
    .input(z.object({ id: z.string().meta({ description: 'Event ID' }) }))
    .output(EventSchema),
  getEventsIdRawBody: oc
    .route({
      method: 'GET',
      path: '/events/{id}/raw_body',
      tags: ['Events'],
      summary: 'Get a event raw body data',
      successDescription: 'A request raw body data',
    })
    .input(z.object({ id: z.string().meta({ description: 'Event ID' }) }))
    .output(RawBodySchema),
  postEventsIdRetry: oc
    .route({
      method: 'POST',
      path: '/events/{id}/retry',
      tags: ['Events'],
      summary: 'Retry an event',
      successDescription: 'Retried event with event attempt',
    })
    .input(z.object({ id: z.string().meta({ description: 'Event ID' }) }))
    .output(RetriedEventSchema),
  putEventsIdMute: oc
    .route({
      method: 'PUT',
      path: '/events/{id}/mute',
      tags: ['Events'],
      summary: 'Mute an event',
      successDescription: 'A single event',
    })
    .input(z.object({ id: z.string().meta({ description: 'Event ID' }) }))
    .output(EventSchema),
  getBulkIgnoredEventsRetry: oc
    .route({
      method: 'GET',
      path: '/bulk/ignored-events/retry',
      tags: ['Bulk retry ignored events'],
      summary: 'Get ignored events bulk retries',
      successDescription: 'List of ignored events bulk retries',
    })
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
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().max(255).meta({ description: 'Bulk retry ID' })),
            ),
          ])
          .meta({ description: 'Filter by bulk retry IDs' })
          .exactOptional(),
        query: z
          .strictObject({
            cause: z
              .union([
                z.string().max(255),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string().max(255)),
                ),
              ])
              .meta({ description: 'The cause of the ignored event' })
              .exactOptional(),
            webhook_id: z
              .union([
                z.string().max(255),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string().max(255)),
                ),
              ])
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
          .stringbool()
          .meta({ description: 'Allow partial filter match on query property' })
          .exactOptional(),
        in_progress: z
          .stringbool()
          .meta({ description: 'Indicates if the bulk retry is currently in progress' })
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
          .meta({
            description: 'The ID to provide in the query to get the previous set of results',
          })
          .exactOptional(),
      }),
    )
    .output(BatchOperationPaginatedResultSchema),
  postBulkIgnoredEventsRetry: oc
    .route({
      method: 'POST',
      path: '/bulk/ignored-events/retry',
      tags: ['Bulk retry ignored events'],
      summary: 'Create an ignored events bulk retry',
      successDescription: 'A single ignored events bulk retry',
    })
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
    .output(BatchOperationSchema),
  getBulkIgnoredEventsRetryPlan: oc
    .route({
      method: 'GET',
      path: '/bulk/ignored-events/retry/plan',
      tags: ['Bulk retry ignored events'],
      summary: 'Generate an ignored events bulk retry plan',
      successDescription: 'Ignored events bulk retry plan',
    })
    .input(
      z.object({
        query: z
          .strictObject({
            cause: z
              .union([
                z.string().max(255),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string().max(255)),
                ),
              ])
              .meta({ description: 'The cause of the ignored event' })
              .exactOptional(),
            webhook_id: z
              .union([
                z.string().max(255),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string().max(255)),
                ),
              ])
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
    ),
  getBulkIgnoredEventsRetryId: oc
    .route({
      method: 'GET',
      path: '/bulk/ignored-events/retry/{id}',
      tags: ['Bulk retry ignored events'],
      summary: 'Get an ignored events bulk retry',
      successDescription: 'A single ignored events bulk retry',
    })
    .input(z.object({ id: z.string().meta({ description: 'Bulk retry ID' }) }))
    .output(BatchOperationSchema),
  postBulkIgnoredEventsRetryIdCancel: oc
    .route({
      method: 'POST',
      path: '/bulk/ignored-events/retry/{id}/cancel',
      tags: ['Bulk retry ignored events'],
      summary: 'Cancel an ignored events bulk retry',
      successDescription: 'A single ignored events bulk retry',
    })
    .input(z.object({ id: z.string().meta({ description: 'Bulk retry ID' }) }))
    .output(BatchOperationSchema),
  getIntegrations: oc
    .route({
      method: 'GET',
      path: '/integrations',
      tags: ['Integrations'],
      summary: 'Get integrations',
      successDescription: 'List of integrations',
    })
    .input(
      z.object({
        label: z.string().meta({ description: 'The integration label' }).exactOptional(),
        provider: IntegrationProviderSchema.exactOptional(),
      }),
    )
    .output(IntegrationPaginatedResultSchema),
  postIntegrations: oc
    .route({
      method: 'POST',
      path: '/integrations',
      tags: ['Integrations'],
      summary: 'Create an integration',
      successDescription: 'A single integration',
    })
    .input(
      z.strictObject({
        label: z.string().meta({ description: 'Label of the integration' }).exactOptional(),
        configs: z
          .union([
            HMACIntegrationConfigsSchema,
            APIKeyIntegrationConfigsSchema,
            HandledAPIKeyIntegrationConfigsSchema,
            HandledHMACConfigsSchema,
            BasicAuthIntegrationConfigsSchema,
            ShopifyIntegrationConfigsSchema,
            VercelLogDrainsIntegrationConfigsSchema,
            z.strictObject({}),
          ])
          .meta({
            description:
              'Decrypted Key/Value object of the associated configuration for that provider',
          })
          .exactOptional(),
        provider: IntegrationProviderSchema.exactOptional(),
        features: z
          .array(IntegrationFeatureSchema)
          .meta({ description: 'List of features to enable (see features list above)' })
          .exactOptional(),
      }),
    )
    .output(IntegrationSchema),
  getIntegrationsId: oc
    .route({
      method: 'GET',
      path: '/integrations/{id}',
      tags: ['Integrations'],
      summary: 'Get an integration',
      successDescription: 'A single integration',
    })
    .input(z.object({ id: z.string().meta({ description: 'Integration ID' }) }))
    .output(IntegrationSchema),
  putIntegrationsId: oc
    .route({
      method: 'PUT',
      path: '/integrations/{id}',
      tags: ['Integrations'],
      summary: 'Update an integration',
      successDescription: 'A single integration',
    })
    .input(
      z.object({
        id: z.string().meta({ description: 'Integration ID' }),
        label: z.string().meta({ description: 'Label of the integration' }).exactOptional(),
        configs: z
          .union([
            HMACIntegrationConfigsSchema,
            APIKeyIntegrationConfigsSchema,
            HandledAPIKeyIntegrationConfigsSchema,
            HandledHMACConfigsSchema,
            BasicAuthIntegrationConfigsSchema,
            ShopifyIntegrationConfigsSchema,
            VercelLogDrainsIntegrationConfigsSchema,
            z.strictObject({}),
          ])
          .meta({
            description:
              'Decrypted Key/Value object of the associated configuration for that provider',
          })
          .exactOptional(),
        provider: IntegrationProviderSchema.exactOptional(),
        features: z
          .array(IntegrationFeatureSchema)
          .meta({ description: 'List of features to enable (see features list above)' })
          .exactOptional(),
      }),
    )
    .output(IntegrationSchema),
  deleteIntegrationsId: oc
    .route({
      method: 'DELETE',
      path: '/integrations/{id}',
      tags: ['Integrations'],
      summary: 'Delete an integration',
      successDescription: 'An object with deleted integration id',
    })
    .input(z.object({ id: z.string().meta({ description: 'Integration ID' }) }))
    .output(DeletedIntegrationSchema),
  putIntegrationsIdAttachSourceId: oc
    .route({
      method: 'PUT',
      path: '/integrations/{id}/attach/{source_id}',
      tags: ['Integrations'],
      summary: 'Attach an integration to a source',
      successDescription: 'Attach operation success status',
    })
    .input(
      z.object({
        id: z.string().meta({ description: 'Integration ID' }),
        source_id: z.string().meta({ description: 'Source ID' }),
      }),
    )
    .output(AttachedIntegrationToSourceSchema),
  putIntegrationsIdDetachSourceId: oc
    .route({
      method: 'PUT',
      path: '/integrations/{id}/detach/{source_id}',
      tags: ['Integrations'],
      summary: 'Detach an integration from a source',
      successDescription: 'Detach operation success status',
    })
    .input(
      z.object({
        id: z.string().meta({ description: 'Integration ID' }),
        source_id: z.string().meta({ description: 'Source ID' }),
      }),
    )
    .output(DetachedIntegrationFromSourceSchema),
  getIssues: oc
    .route({
      method: 'GET',
      path: '/issues',
      tags: ['Issues'],
      summary: 'Get issues',
      successDescription: 'List of issues',
    })
    .input(
      z.object({
        id: z
          .union([
            z
              .string()
              .max(255)
              .meta({ examples: ['iss_YXKv5OdJXCiVwkPhGy'] }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .string()
                  .max(255)
                  .meta({ examples: ['iss_YXKv5OdJXCiVwkPhGy'] }),
              ),
            ),
          ])
          .meta({ description: 'Filter by Issue IDs' })
          .exactOptional(),
        issue_trigger_id: z
          .union([
            z
              .string()
              .max(255)
              .meta({ description: 'Issue trigger ID', examples: ['it_BXKv5OdJXCiVwkPhGy'] }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .string()
                  .max(255)
                  .meta({ description: 'Issue trigger ID', examples: ['it_BXKv5OdJXCiVwkPhGy'] }),
              ),
            ),
          ])
          .meta({ description: 'Filter by Issue trigger IDs' })
          .exactOptional(),
        type: z
          .union([
            z
              .enum(['delivery', 'transformation', 'backpressure'])
              .meta({ description: 'Issue type', examples: ['delivery'] }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .enum(['delivery', 'transformation', 'backpressure'])
                  .meta({ description: 'Issue type', examples: ['delivery'] }),
              ),
            ),
          ])
          .meta({ description: 'Filter by Issue types' })
          .exactOptional(),
        status: z
          .union([
            z
              .enum(['OPENED', 'IGNORED', 'ACKNOWLEDGED', 'RESOLVED'])
              .meta({ description: 'Issue status', examples: ['OPENED'] }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .enum(['OPENED', 'IGNORED', 'ACKNOWLEDGED', 'RESOLVED'])
                  .meta({ description: 'Issue status', examples: ['OPENED'] }),
              ),
            ),
          ])
          .meta({ description: 'Filter by Issue statuses' })
          .exactOptional(),
        merged_with: z
          .union([
            z.string().meta({ description: 'Issue ID', examples: ['iss_AXKv3OdJXCiKlkPhDz'] }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.string().meta({ description: 'Issue ID', examples: ['iss_AXKv3OdJXCiKlkPhDz'] }),
              ),
            ),
          ])
          .meta({ description: 'Filter by Merged Issue IDs' })
          .exactOptional(),
        aggregation_keys: z
          .strictObject({
            webhook_id: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            response_status: z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.float32(),
                ),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' &&
                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                          ? Number(val)
                          : val,
                      z.float32(),
                    ),
                  ),
                ),
              ])
              .exactOptional(),
            error_code: z
              .union([
                AttemptErrorCodesSchema,
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(AttemptErrorCodesSchema),
                ),
              ])
              .exactOptional(),
          })
          .meta({ description: 'Filter by aggregation keys' })
          .exactOptional(),
        created_at: z
          .union([z.iso.datetime({ offset: true }).nullable(), OperatorsSchema])
          .meta({ description: 'Filter by created dates' })
          .exactOptional(),
        first_seen_at: z
          .union([z.iso.datetime({ offset: true }).nullable(), OperatorsSchema])
          .meta({ description: 'Filter by first seen dates' })
          .exactOptional(),
        last_seen_at: z
          .union([z.iso.datetime({ offset: true }).nullable(), OperatorsSchema])
          .meta({ description: 'Filter by last seen dates' })
          .exactOptional(),
        dismissed_at: z
          .union([z.iso.datetime({ offset: true }).nullable(), OperatorsSchema])
          .meta({ description: 'Filter by dismissed dates' })
          .exactOptional(),
        order_by: z
          .union([
            z.enum(['created_at', 'first_seen_at', 'last_seen_at', 'opened_at', 'status']),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(
                  z.enum(['created_at', 'first_seen_at', 'last_seen_at', 'opened_at', 'status']),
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
          .meta({
            description: 'The ID to provide in the query to get the previous set of results',
          })
          .exactOptional(),
      }),
    )
    .output(IssueWithDataPaginatedResultSchema),
  getIssuesCount: oc
    .route({
      method: 'GET',
      path: '/issues/count',
      tags: ['Issues'],
      summary: 'Get the number of issues',
      successDescription: 'Issue count',
    })
    .input(
      z.object({
        id: z
          .union([
            z
              .string()
              .max(255)
              .meta({ examples: ['iss_YXKv5OdJXCiVwkPhGy'] }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .string()
                  .max(255)
                  .meta({ examples: ['iss_YXKv5OdJXCiVwkPhGy'] }),
              ),
            ),
          ])
          .meta({ description: 'Filter by Issue IDs' })
          .exactOptional(),
        issue_trigger_id: z
          .union([
            z
              .string()
              .max(255)
              .meta({ description: 'Issue trigger ID', examples: ['it_BXKv5OdJXCiVwkPhGy'] }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .string()
                  .max(255)
                  .meta({ description: 'Issue trigger ID', examples: ['it_BXKv5OdJXCiVwkPhGy'] }),
              ),
            ),
          ])
          .meta({ description: 'Filter by Issue trigger IDs' })
          .exactOptional(),
        type: z
          .union([
            z
              .enum(['delivery', 'transformation', 'backpressure'])
              .meta({ description: 'Issue type', examples: ['delivery'] }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .enum(['delivery', 'transformation', 'backpressure'])
                  .meta({ description: 'Issue type', examples: ['delivery'] }),
              ),
            ),
          ])
          .meta({ description: 'Filter by Issue types' })
          .exactOptional(),
        status: z
          .union([
            z
              .enum(['OPENED', 'IGNORED', 'ACKNOWLEDGED', 'RESOLVED'])
              .meta({ description: 'Issue status', examples: ['OPENED'] }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .enum(['OPENED', 'IGNORED', 'ACKNOWLEDGED', 'RESOLVED'])
                  .meta({ description: 'Issue status', examples: ['OPENED'] }),
              ),
            ),
          ])
          .meta({ description: 'Filter by Issue statuses' })
          .exactOptional(),
        merged_with: z
          .union([
            z.string().meta({ description: 'Issue ID', examples: ['iss_AXKv3OdJXCiKlkPhDz'] }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.string().meta({ description: 'Issue ID', examples: ['iss_AXKv3OdJXCiKlkPhDz'] }),
              ),
            ),
          ])
          .meta({ description: 'Filter by Merged Issue IDs' })
          .exactOptional(),
        aggregation_keys: z
          .strictObject({
            webhook_id: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            response_status: z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.float32(),
                ),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' &&
                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                          ? Number(val)
                          : val,
                      z.float32(),
                    ),
                  ),
                ),
              ])
              .exactOptional(),
            error_code: z
              .union([
                AttemptErrorCodesSchema,
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(AttemptErrorCodesSchema),
                ),
              ])
              .exactOptional(),
          })
          .meta({ description: 'Filter by aggregation keys' })
          .exactOptional(),
        created_at: z
          .union([z.iso.datetime({ offset: true }).nullable(), OperatorsSchema])
          .meta({ description: 'Filter by created dates' })
          .exactOptional(),
        first_seen_at: z
          .union([z.iso.datetime({ offset: true }).nullable(), OperatorsSchema])
          .meta({ description: 'Filter by first seen dates' })
          .exactOptional(),
        last_seen_at: z
          .union([z.iso.datetime({ offset: true }).nullable(), OperatorsSchema])
          .meta({ description: 'Filter by last seen dates' })
          .exactOptional(),
        dismissed_at: z
          .union([z.iso.datetime({ offset: true }).nullable(), OperatorsSchema])
          .meta({ description: 'Filter by dismissed dates' })
          .exactOptional(),
        order_by: z
          .union([
            z.enum(['created_at', 'first_seen_at', 'last_seen_at', 'opened_at', 'status']),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z
                .array(
                  z.enum(['created_at', 'first_seen_at', 'last_seen_at', 'opened_at', 'status']),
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
          .meta({
            description: 'The ID to provide in the query to get the previous set of results',
          })
          .exactOptional(),
      }),
    )
    .output(IssueCountSchema),
  getIssuesId: oc
    .route({
      method: 'GET',
      path: '/issues/{id}',
      tags: ['Issues'],
      summary: 'Get a single issue',
      successDescription: 'A single issue',
    })
    .input(z.object({ id: z.string().meta({ description: 'Issue ID' }) }))
    .output(IssueWithDataSchema),
  putIssuesId: oc
    .route({
      method: 'PUT',
      path: '/issues/{id}',
      tags: ['Issues'],
      summary: 'Update issue',
      successDescription: 'Updated issue',
    })
    .input(
      z.object({
        id: z.string().meta({ description: 'Issue ID' }),
        status: z
          .enum(['OPENED', 'IGNORED', 'ACKNOWLEDGED', 'RESOLVED'])
          .meta({ description: 'New status' }),
      }),
    )
    .output(IssueSchema),
  deleteIssuesId: oc
    .route({
      method: 'DELETE',
      path: '/issues/{id}',
      tags: ['Issues'],
      summary: 'Dismiss an issue',
      successDescription: 'Dismissed issue',
    })
    .input(z.object({ id: z.string().meta({ description: 'Issue ID' }) }))
    .output(IssueSchema),
  getRequests: oc
    .route({
      method: 'GET',
      path: '/requests',
      tags: ['Requests'],
      summary: 'Get requests',
      successDescription: 'List of requests',
    })
    .input(
      z.object({
        id: z
          .union([
            z.string().max(255).meta({ description: 'Request ID' }),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().max(255).meta({ description: 'Request ID' })),
            ),
          ])
          .meta({ description: 'Filter by requests IDs' })
          .exactOptional(),
        status: z
          .enum(['accepted', 'rejected'])
          .meta({ description: 'Filter by status' })
          .exactOptional(),
        rejection_cause: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .union([
                RequestRejectionCauseSchema,
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(RequestRejectionCauseSchema),
                ),
              ])
              .nullable()
              .meta({ description: 'Filter by rejection cause' }),
          )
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
        verified: z
          .stringbool()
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
          .meta({ description: 'URL Encoded string of the value to match partially to the path' })
          .exactOptional(),
        ignored_count: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
            OperatorsSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
              ),
            ),
          ])
          .meta({ description: 'Filter by count of ignored events' })
          .exactOptional(),
        events_count: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0),
            ),
            OperatorsSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
              ),
            ),
          ])
          .meta({ description: 'Filter by count of events' })
          .exactOptional(),
        ingested_at: z
          .union([z.iso.datetime({ offset: true }), OperatorsSchema])
          .meta({ description: 'Filter by event ingested date' })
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
        include: z.literal('data').exactOptional(),
        order_by: z
          .enum(['ingested_at', 'created_at'])
          .meta({ description: 'Sort key' })
          .exactOptional(),
        dir: z.enum(['asc', 'desc']).meta({ description: 'Sort direction' }).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
          .meta({
            description: 'The ID to provide in the query to get the previous set of results',
          })
          .exactOptional(),
      }),
    )
    .output(RequestPaginatedResultSchema),
  getRequestsId: oc
    .route({
      method: 'GET',
      path: '/requests/{id}',
      tags: ['Requests'],
      summary: 'Get a request',
      successDescription: 'A single request',
    })
    .input(z.object({ id: z.string().meta({ description: 'Request ID' }) }))
    .output(RequestSchema),
  getRequestsIdRawBody: oc
    .route({
      method: 'GET',
      path: '/requests/{id}/raw_body',
      tags: ['Requests'],
      summary: 'Get a request raw body data',
      successDescription: 'A request raw body data',
    })
    .input(z.object({ id: z.string().meta({ description: 'Request ID' }) }))
    .output(RawBodySchema),
  postRequestsIdRetry: oc
    .route({
      method: 'POST',
      path: '/requests/{id}/retry',
      tags: ['Requests'],
      summary: 'Retry a request',
      successDescription: 'Retry request operation result',
    })
    .input(
      z.object({
        id: z.string().meta({ description: 'Request ID' }),
        webhook_ids: z
          .array(z.string().max(255).meta({ description: 'Webhook ID' }))
          .meta({
            description:
              'Subset of webhook_ids to re-run the event logic on. Useful to retry only specific ignored_events',
          }),
      }),
    )
    .output(RetryRequestSchema),
  getRequestsIdEvents: oc
    .route({
      method: 'GET',
      path: '/requests/{id}/events',
      tags: ['Requests'],
      summary: 'Get request events',
      successDescription: 'List of events',
    })
    .input(
      z.object({
        id: z.string().meta({ description: 'Request ID' }),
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
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
          .meta({
            description: 'The ID to provide in the query to get the previous set of results',
          })
          .exactOptional(),
      }),
    )
    .output(EventPaginatedResultSchema),
  getRequestsIdIgnoredEvents: oc
    .route({
      method: 'GET',
      path: '/requests/{id}/ignored_events',
      tags: ['Requests'],
      summary: 'Get request ignored events',
      successDescription: 'List of ignored events',
    })
    .input(
      z.object({
        id: z.string().meta({ description: 'Request ID' }),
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
          .meta({
            description: 'The ID to provide in the query to get the previous set of results',
          })
          .exactOptional(),
      }),
    )
    .output(IgnoredEventPaginatedResultSchema),
  getBulkRequestsRetry: oc
    .route({
      method: 'GET',
      path: '/bulk/requests/retry',
      tags: ['Bulk retry requests'],
      summary: 'Get request bulk retries',
      successDescription: 'List of request bulk retries',
    })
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
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().max(255).meta({ description: 'Bulk retry ID' })),
            ),
          ])
          .meta({ description: 'Filter by bulk retry IDs' })
          .exactOptional(),
        in_progress: z
          .stringbool()
          .meta({ description: 'Indicates if the bulk retry is currently in progress' })
          .exactOptional(),
        query: z
          .strictObject({
            id: z
              .union([
                z.string().max(255).meta({ description: 'Request ID' }),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string().max(255).meta({ description: 'Request ID' })),
                ),
              ])
              .meta({ description: 'Filter by requests IDs' })
              .exactOptional(),
            status: z
              .enum(['accepted', 'rejected'])
              .meta({ description: 'Filter by status' })
              .exactOptional(),
            rejection_cause: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .union([
                    RequestRejectionCauseSchema,
                    z.preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(RequestRejectionCauseSchema),
                    ),
                  ])
                  .nullable()
                  .meta({ description: 'Filter by rejection cause' }),
              )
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
            verified: z
              .stringbool()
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
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                OperatorsSchema,
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(0),
                    ),
                  ),
                ),
              ])
              .meta({ description: 'Filter by count of ignored events' })
              .exactOptional(),
            events_count: z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                OperatorsSchema,
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(0),
                    ),
                  ),
                ),
              ])
              .meta({ description: 'Filter by count of events' })
              .exactOptional(),
            ingested_at: z
              .union([z.iso.datetime({ offset: true }), OperatorsSchema])
              .meta({ description: 'Filter by event ingested date' })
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
            include: z.literal('data').exactOptional(),
            order_by: z
              .enum(['ingested_at', 'created_at'])
              .meta({ description: 'Sort key' })
              .exactOptional(),
            dir: z.enum(['asc', 'desc']).meta({ description: 'Sort direction' }).exactOptional(),
            limit: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(0).max(255),
              )
              .meta({ description: 'Result set size' })
              .exactOptional(),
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
          .stringbool()
          .meta({ description: 'Allow partial filter match on query property' })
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
          .meta({
            description: 'The ID to provide in the query to get the previous set of results',
          })
          .exactOptional(),
      }),
    )
    .output(BatchOperationPaginatedResultSchema),
  postBulkRequestsRetry: oc
    .route({
      method: 'POST',
      path: '/bulk/requests/retry',
      tags: ['Bulk retry requests'],
      summary: 'Create a requests bulk retry',
      successDescription: 'A single requests bulk retry',
    })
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
    .output(BatchOperationSchema),
  getBulkRequestsRetryPlan: oc
    .route({
      method: 'GET',
      path: '/bulk/requests/retry/plan',
      tags: ['Bulk retry requests'],
      summary: 'Generate a requests bulk retry plan',
      successDescription: 'Requests bulk retry plan',
    })
    .input(
      z.object({
        query: z
          .strictObject({
            id: z
              .union([
                z.string().max(255).meta({ description: 'Request ID' }),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string().max(255).meta({ description: 'Request ID' })),
                ),
              ])
              .meta({ description: 'Filter by requests IDs' })
              .exactOptional(),
            status: z
              .enum(['accepted', 'rejected'])
              .meta({ description: 'Filter by status' })
              .exactOptional(),
            rejection_cause: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .union([
                    RequestRejectionCauseSchema,
                    z.preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(RequestRejectionCauseSchema),
                    ),
                  ])
                  .nullable()
                  .meta({ description: 'Filter by rejection cause' }),
              )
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
            verified: z
              .stringbool()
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
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                OperatorsSchema,
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(0),
                    ),
                  ),
                ),
              ])
              .meta({ description: 'Filter by count of ignored events' })
              .exactOptional(),
            events_count: z
              .union([
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                OperatorsSchema,
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(0),
                    ),
                  ),
                ),
              ])
              .meta({ description: 'Filter by count of events' })
              .exactOptional(),
            ingested_at: z
              .union([z.iso.datetime({ offset: true }), OperatorsSchema])
              .meta({ description: 'Filter by event ingested date' })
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
    ),
  getBulkRequestsRetryId: oc
    .route({
      method: 'GET',
      path: '/bulk/requests/retry/{id}',
      tags: ['Bulk retry requests'],
      summary: 'Get a requests bulk retry',
      successDescription: 'A single requests bulk retry',
    })
    .input(z.object({ id: z.string().meta({ description: 'Bulk retry ID' }) }))
    .output(BatchOperationSchema),
  postBulkRequestsRetryIdCancel: oc
    .route({
      method: 'POST',
      path: '/bulk/requests/retry/{id}/cancel',
      tags: ['Bulk retry requests'],
      summary: 'Cancel a requests bulk retry',
      successDescription: 'A single requests bulk retry',
    })
    .input(z.object({ id: z.string().meta({ description: 'Bulk retry ID' }) }))
    .output(BatchOperationSchema),
  getSources: oc
    .route({
      method: 'GET',
      path: '/sources',
      tags: ['Sources'],
      summary: 'Get sources',
      successDescription: 'List of sources',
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
          .meta({ description: 'Filter by source IDs' })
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
          .meta({ description: 'The source name' })
          .exactOptional(),
        disabled: z
          .stringbool()
          .meta({ description: 'Include disabled resources in the response' })
          .exactOptional(),
        disabled_at: z
          .union([z.iso.datetime({ offset: true }).nullable(), OperatorsSchema])
          .meta({ description: 'Date the source was disabled' })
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
          .meta({
            description: 'The ID to provide in the query to get the previous set of results',
          })
          .exactOptional(),
      }),
    )
    .output(SourcePaginatedResultSchema),
  postSources: oc
    .route({
      method: 'POST',
      path: '/sources',
      tags: ['Sources'],
      summary: 'Create a source',
      successDescription: 'A single source',
    })
    .input(
      z.strictObject({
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
      }),
    )
    .output(SourceSchema),
  putSources: oc
    .route({
      method: 'PUT',
      path: '/sources',
      tags: ['Sources'],
      summary: 'Update or create a source',
      successDescription: 'A single source',
    })
    .input(
      z.strictObject({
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
      }),
    )
    .output(SourceSchema),
  getSourcesId: oc
    .route({
      method: 'GET',
      path: '/sources/{id}',
      tags: ['Sources'],
      summary: 'Get a source',
      successDescription: 'A single source',
    })
    .input(
      z.object({
        id: z.string().meta({ description: 'Source ID' }),
        include: z.literal('verification.configs').exactOptional(),
      }),
    )
    .output(SourceSchema),
  putSourcesId: oc
    .route({
      method: 'PUT',
      path: '/sources/{id}',
      tags: ['Sources'],
      summary: 'Update a source',
      successDescription: 'A single source',
    })
    .input(
      z.object({
        id: z.string().meta({ description: 'Source ID' }),
        name: z
          .string()
          .regex(/^[A-z0-9-_]+$/)
          .max(155)
          .meta({ description: 'A unique name for the source' })
          .exactOptional(),
        description: z
          .string()
          .max(500)
          .nullable()
          .meta({ description: 'Description for the source' })
          .exactOptional(),
        allowed_http_methods: SourceAllowedHTTPMethodSchema.exactOptional(),
        custom_response: SourceCustomResponseSchema.exactOptional(),
        verification: VerificationConfigSchema.exactOptional(),
      }),
    )
    .output(SourceSchema),
  deleteSourcesId: oc
    .route({
      method: 'DELETE',
      path: '/sources/{id}',
      tags: ['Sources'],
      summary: 'Delete a source',
      successDescription: 'A single source',
    })
    .input(z.object({ id: z.string() }))
    .output(z.strictObject({ id: z.string().meta({ description: 'ID of the source' }) })),
  putSourcesIdDisable: oc
    .route({
      method: 'PUT',
      path: '/sources/{id}/disable',
      tags: ['Sources'],
      summary: 'Disable a source',
      successDescription: 'A single source',
    })
    .input(z.object({ id: z.string().meta({ description: 'Source ID' }) }))
    .output(SourceSchema),
  putSourcesIdArchive: oc
    .route({
      method: 'PUT',
      path: '/sources/{id}/archive',
      tags: ['Sources'],
      summary: 'Disable a source',
      successDescription: 'A single source',
    })
    .input(z.object({ id: z.string().meta({ description: 'Source ID' }) }))
    .output(SourceSchema),
  putSourcesIdEnable: oc
    .route({
      method: 'PUT',
      path: '/sources/{id}/enable',
      tags: ['Sources'],
      summary: 'Enable a source',
      successDescription: 'A single source',
    })
    .input(z.object({ id: z.string().meta({ description: 'Source ID' }) }))
    .output(SourceSchema),
  putSourcesIdUnarchive: oc
    .route({
      method: 'PUT',
      path: '/sources/{id}/unarchive',
      tags: ['Sources'],
      summary: 'Enable a source',
      successDescription: 'A single source',
    })
    .input(z.object({ id: z.string().meta({ description: 'Source ID' }) }))
    .output(SourceSchema),
  putNotificationsWebhooks: oc
    .route({
      method: 'PUT',
      path: '/notifications/webhooks',
      tags: ['Notifications'],
      summary: 'Toggle webhook notifications for the project',
      successDescription: 'Toggle operation status response',
    })
    .input(
      z.strictObject({
        enabled: z
          .boolean()
          .meta({ description: 'Enable or disable webhook notifications on the project' })
          .exactOptional(),
        topics: z
          .array(TopicsValueSchema)
          .meta({ description: 'List of topics to send notifications for' })
          .exactOptional(),
        source_id: z
          .string()
          .meta({ description: 'The Hookdeck Source to send the webhook to' })
          .exactOptional(),
      }),
    )
    .output(ToggleWebhookNotificationsSchema),
  getTeamsCurrentCustomDomains: oc
    .route({
      method: 'GET',
      path: '/teams/current/custom_domains',
      tags: ['Notifications'],
      summary: 'List all custom domains and their verification statuses for the project',
      successDescription: 'List of custom domains',
    })
    .output(ListCustomDomainSchemaSchema),
  postTeamsCurrentCustomDomains: oc
    .route({
      method: 'POST',
      path: '/teams/current/custom_domains',
      tags: ['Notifications'],
      summary: 'Add a custom domain to the project',
      successDescription: 'Custom domain successfuly added',
    })
    .input(AddCustomHostnameSchema)
    .output(AddCustomHostnameSchema),
  deleteTeamsCurrentCustomDomainsDomainId: oc
    .route({
      method: 'DELETE',
      path: '/teams/current/custom_domains/{domain_id}',
      tags: ['Notifications'],
      summary: 'Removes a custom domain from the project',
      successDescription: 'Custom domain successfuly removed',
    })
    .input(z.object({ domain_id: z.string() }))
    .output(DeleteCustomDomainSchemaSchema),
  getTransformations: oc
    .route({
      method: 'GET',
      path: '/transformations',
      tags: ['Transformations'],
      summary: 'Get transformations',
      successDescription: 'List of transformations',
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
          .meta({ description: 'Filter by transformation IDs' })
          .exactOptional(),
        name: z
          .union([
            z
              .string()
              .regex(/^[A-z0-9-_]+$/)
              .max(155)
              .nullable(),
            OperatorsSchema,
          ])
          .meta({ description: 'Filter by transformation name' })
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
          .meta({
            description: 'The ID to provide in the query to get the previous set of results',
          })
          .exactOptional(),
      }),
    )
    .output(TransformationPaginatedResultSchema),
  postTransformations: oc
    .route({
      method: 'POST',
      path: '/transformations',
      tags: ['Transformations'],
      summary: 'Create a transformation',
      successDescription: 'A single transformation',
    })
    .input(
      z.strictObject({
        name: z
          .string()
          .regex(/^[A-z0-9-_]+$/)
          .max(155)
          .meta({ description: 'A unique, human-friendly name for the transformation' }),
        code: z.string().meta({ description: 'JavaScript code to be executed as string' }),
        env: z
          .looseObject({})
          .refine((val) => Object.values(val).every((value) => z.string().safeParse(value).success))
          .meta({
            description: 'Key-value environment variables to be passed to the transformation',
          })
          .exactOptional(),
      }),
    )
    .output(TransformationSchema),
  putTransformations: oc
    .route({
      method: 'PUT',
      path: '/transformations',
      tags: ['Transformations'],
      summary: 'Update or create a transformation',
      successDescription: 'A single transformation',
    })
    .input(
      z.strictObject({
        name: z
          .string()
          .regex(/^[A-z0-9-_]+$/)
          .max(155)
          .meta({ description: 'A unique, human-friendly name for the transformation' }),
        code: z.string().meta({ description: 'JavaScript code to be executed as string' }),
        env: z
          .looseObject({})
          .refine((val) => Object.values(val).every((value) => z.string().safeParse(value).success))
          .meta({
            description: 'Key-value environment variables to be passed to the transformation',
          })
          .exactOptional(),
      }),
    )
    .output(TransformationSchema),
  getTransformationsId: oc
    .route({
      method: 'GET',
      path: '/transformations/{id}',
      tags: ['Transformations'],
      summary: 'Get a transformation',
      successDescription: 'A single transformation',
    })
    .input(z.object({ id: z.string().meta({ description: 'Transformation ID' }) }))
    .output(TransformationSchema),
  putTransformationsId: oc
    .route({
      method: 'PUT',
      path: '/transformations/{id}',
      tags: ['Transformations'],
      summary: 'Update a transformation',
      successDescription: 'A single transformation',
    })
    .input(
      z.object({
        id: z.string().meta({ description: 'Transformation ID' }),
        name: z
          .string()
          .regex(/^[A-z0-9-_]+$/)
          .max(155)
          .meta({ description: 'A unique, human-friendly name for the transformation' })
          .exactOptional(),
        code: z.string().meta({ description: 'JavaScript code to be executed' }).exactOptional(),
        env: z
          .looseObject({})
          .refine((val) => Object.values(val).every((value) => z.string().safeParse(value).success))
          .meta({
            description: 'Key-value environment variables to be passed to the transformation',
          })
          .exactOptional(),
      }),
    )
    .output(TransformationSchema),
  deleteTransformationsId: oc
    .route({
      method: 'DELETE',
      path: '/transformations/{id}',
      tags: ['Transformations'],
      summary: 'Delete a transformation',
      successDescription: 'An object with deleted transformation id',
    })
    .input(z.object({ id: z.string().meta({ description: 'Transformation ID' }) }))
    .output(z.strictObject({ id: z.string().meta({ description: 'ID of the Transformation' }) })),
  putTransformationsRun: oc
    .route({
      method: 'PUT',
      path: '/transformations/run',
      tags: ['Transformations'],
      summary: 'Test a transformation code',
      successDescription: 'Transformation run output',
    })
    .input(
      z.strictObject({
        env: z
          .looseObject({})
          .refine((val) => Object.values(val).every((value) => z.string().safeParse(value).success))
          .meta({
            description: 'Key-value environment variables to be passed to the transformation',
          })
          .exactOptional(),
        webhook_id: z
          .string()
          .meta({ description: 'ID of the connection to use for the execution `context`' })
          .exactOptional(),
        code: z.string().meta({ description: 'JavaScript code to be executed' }).exactOptional(),
        transformation_id: z.string().meta({ description: 'Transformation ID' }).exactOptional(),
        request: z
          .strictObject({
            headers: z
              .looseObject({})
              .refine((val) =>
                Object.values(val).every((value) => z.string().safeParse(value).success),
              )
              .meta({ description: 'Headers of the request' }),
            body: z
              .union([z.strictObject({}), z.string()])
              .meta({ description: 'Body of the request' })
              .exactOptional(),
            path: z
              .string()
              .nullable()
              .meta({ description: 'Path of the request' })
              .exactOptional(),
            query: z
              .string()
              .nullable()
              .meta({ description: 'String representation of the query params of the request' })
              .exactOptional(),
            parsed_query: z
              .strictObject({})
              .meta({ description: 'JSON representation of the query params' })
              .exactOptional(),
          })
          .meta({ description: 'Request input to use for the transformation execution' })
          .exactOptional(),
        event_id: z.string().exactOptional(),
      }),
    )
    .output(TransformationExecutorOutputSchema),
  getTransformationsIdExecutions: oc
    .route({
      method: 'GET',
      path: '/transformations/{id}/executions',
      tags: ['Transformations'],
      summary: 'Get transformation executions',
      successDescription: 'List of transformation executions',
    })
    .input(
      z.object({
        id: z.string().meta({ description: 'Transformation ID' }),
        log_level: z
          .union([
            z.enum(['debug', 'info', 'warn', 'error', 'fatal']).nullable(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['debug', 'info', 'warn', 'error', 'fatal']).nullable()),
            ),
          ])
          .meta({ description: 'Log level of the execution' })
          .exactOptional(),
        webhook_id: z
          .union([
            z.string().max(255),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().max(255)),
            ),
          ])
          .meta({ description: 'ID of the connection the execution was run for' })
          .exactOptional(),
        issue_id: z
          .union([
            z.string().max(255),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().max(255)),
            ),
          ])
          .meta({ description: 'ID of the associated issue' })
          .exactOptional(),
        created_at: z
          .union([z.iso.datetime({ offset: true }), OperatorsSchema])
          .meta({ description: "ISO date of the transformation's execution" })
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
          .meta({
            description: 'The ID to provide in the query to get the previous set of results',
          })
          .exactOptional(),
      }),
    )
    .output(TransformationExecutionPaginatedResultSchema),
  getTransformationsIdExecutionsExecutionId: oc
    .route({
      method: 'GET',
      path: '/transformations/{id}/executions/{execution_id}',
      tags: ['Transformations'],
      summary: 'Get a transformation execution',
      successDescription: 'A single transformation execution',
    })
    .input(
      z.object({
        id: z.string().meta({ description: 'Transformation ID' }),
        execution_id: z.string().meta({ description: 'Execution ID' }),
      }),
    )
    .output(TransformationExecutionSchema),
  getConnections: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
          .meta({
            description: 'The ID to provide in the query to get the previous set of results',
          })
          .exactOptional(),
      }),
    )
    .output(ConnectionPaginatedResultSchema),
  postConnections: oc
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
    .output(ConnectionSchema),
  putConnections: oc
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
    .output(ConnectionSchema),
  getConnectionsCount: oc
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
    .output(z.strictObject({ count: z.float32().meta({ description: 'Count of connections' }) })),
  getConnectionsId: oc
    .route({
      method: 'GET',
      path: '/connections/{id}',
      tags: ['Connections'],
      summary: 'Get a single connection',
      successDescription: 'A single connection',
    })
    .input(z.object({ id: z.string().meta({ description: 'Connection ID' }) }))
    .output(ConnectionSchema),
  putConnectionsId: oc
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
    .output(ConnectionSchema),
  deleteConnectionsId: oc
    .route({
      method: 'DELETE',
      path: '/connections/{id}',
      tags: ['Connections'],
      summary: 'Delete a connection',
      successDescription: 'A single connection',
    })
    .input(z.object({ id: z.string() }))
    .output(z.strictObject({ id: z.string().meta({ description: 'ID of the connection' }) })),
  putConnectionsIdDisable: oc
    .route({
      method: 'PUT',
      path: '/connections/{id}/disable',
      tags: ['Connections'],
      summary: 'Disable a connection',
      successDescription: 'A single connection',
    })
    .input(z.object({ id: z.string().meta({ description: 'Connection ID' }) }))
    .output(ConnectionSchema),
  putConnectionsIdArchive: oc
    .route({
      method: 'PUT',
      path: '/connections/{id}/archive',
      tags: ['Connections'],
      summary: 'Disable a connection',
      successDescription: 'A single connection',
    })
    .input(z.object({ id: z.string().meta({ description: 'Connection ID' }) }))
    .output(ConnectionSchema),
  putConnectionsIdEnable: oc
    .route({
      method: 'PUT',
      path: '/connections/{id}/enable',
      tags: ['Connections'],
      summary: 'Enable a connection',
      successDescription: 'A single connection',
    })
    .input(z.object({ id: z.string().meta({ description: 'Connection ID' }) }))
    .output(ConnectionSchema),
  putConnectionsIdUnarchive: oc
    .route({
      method: 'PUT',
      path: '/connections/{id}/unarchive',
      tags: ['Connections'],
      summary: 'Enable a connection',
      successDescription: 'A single connection',
    })
    .input(z.object({ id: z.string().meta({ description: 'Connection ID' }) }))
    .output(ConnectionSchema),
  putConnectionsIdPause: oc
    .route({
      method: 'PUT',
      path: '/connections/{id}/pause',
      tags: ['Connections'],
      summary: 'Pause a connection',
      successDescription: 'A single connection',
    })
    .input(z.object({ id: z.string().meta({ description: 'Connection ID' }) }))
    .output(ConnectionSchema),
  putConnectionsIdUnpause: oc
    .route({
      method: 'PUT',
      path: '/connections/{id}/unpause',
      tags: ['Connections'],
      summary: 'Unpause a connection',
      successDescription: 'A single connection',
    })
    .input(z.object({ id: z.string().meta({ description: 'Connection ID' }) }))
    .output(ConnectionSchema),
}
