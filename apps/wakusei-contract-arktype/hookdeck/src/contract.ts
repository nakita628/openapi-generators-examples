import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Filter by issue trigger name'),
        'type?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            IssueTypeSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(IssueTypeSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'disabled_at?': type(
          type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
        )
          .or(OperatorsSchema)
          .describe('Date when the issue trigger was disabled'),
        'order_by?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type("'created_at' | 'type'"),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type("'created_at' | 'type'").array()).and(type('unknown[] == 2')),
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
      type({
        type: IssueTypeSchema,
        'configs?': type(
          type(IssueTriggerDeliveryConfigsSchema).or(IssueTriggerTransformationConfigsSchema),
        )
          .or(IssueTriggerBackpressureConfigsSchema)
          .describe('Configuration object for the specific issue type selected'),
        channels: IssueTriggerChannelsSchema,
        'name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('Optional unique name to use as reference when using the API'),
        '+': 'reject',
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
      type({
        type: IssueTypeSchema,
        'configs?': type(
          type(IssueTriggerDeliveryConfigsSchema).or(IssueTriggerTransformationConfigsSchema),
        )
          .or(IssueTriggerBackpressureConfigsSchema)
          .describe('Configuration object for the specific issue type selected'),
        channels: IssueTriggerChannelsSchema,
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Required unique name to use as reference when using the API'),
        '+': 'reject',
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
    .input(type({ id: type('string').describe('Issue trigger ID') }))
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
      type({
        id: type('string').describe('Issue trigger ID'),
        'configs?': type(
          type(IssueTriggerDeliveryConfigsSchema).or(IssueTriggerTransformationConfigsSchema),
        )
          .or(IssueTriggerBackpressureConfigsSchema)
          .describe('Configuration object for the specific issue type selected'),
        'channels?': IssueTriggerChannelsSchema,
        'disabled_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Date when the issue trigger was disabled'),
        'name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        )
          .or('null')
          .describe('Optional unique name to use as reference when using the API'),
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
    .input(type({ id: type('string').describe('Issue trigger ID') }))
    .output(DeletedIssueTriggerResponseSchema),
  putIssueTriggersIdDisable: oc
    .route({
      method: 'PUT',
      path: '/issue-triggers/{id}/disable',
      tags: ['Issue Triggers'],
      summary: 'Disable an issue trigger',
      successDescription: 'A single issue trigger',
    })
    .input(type({ id: type('string').describe('Issue trigger ID') }))
    .output(IssueTriggerSchema),
  putIssueTriggersIdEnable: oc
    .route({
      method: 'PUT',
      path: '/issue-triggers/{id}/enable',
      tags: ['Issue Triggers'],
      summary: 'Enable an issue trigger',
      successDescription: 'A single issue trigger',
    })
    .input(type({ id: type('string').describe('Issue trigger ID') }))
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
      type({
        'event_id?': type('unknown')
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
                      (data, ctx) =>
                        [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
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
          .describe('Event the attempt is associated with'),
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
    .output(EventAttemptPaginatedResultSchema),
  getAttemptsId: oc
    .route({
      method: 'GET',
      path: '/attempts/{id}',
      tags: ['Attempts'],
      summary: 'Get a single attempt',
      successDescription: 'A single attempt',
    })
    .input(type({ id: type('string').describe('Attempt ID') }))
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
      type({
        'id?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('Bookmark ID'),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                    )
                    .describe('Bookmark ID'),
                ).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Filter by bookmark IDs'),
        'name?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .and(/^[A-z0-9-_]+$/)
                .narrow(
                  (data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'),
                )
                .describe('Bookmark name'),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .and(/^[A-z0-9-_]+$/)
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 155 || ctx.mustBe('at most 155 characters'),
                    )
                    .describe('Bookmark name'),
                ).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Filter by bookmark name'),
        'webhook_id?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('Connection ID'),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                    )
                    .describe('Connection ID'),
                ).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Filter by associated connection ID'),
        'event_data_id?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('Event Data ID'),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                    )
                    .describe('Event Data ID'),
                ).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Filter by associated event data ID'),
        'label?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('Bookmark label'),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                    )
                    .describe('Bookmark label'),
                ).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Filter by label'),
        'last_used_at?': type(
          type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          )
            .or('null')
            .describe('Last used date'),
        )
          .or(OperatorsSchema)
          .describe('Filter by last used date'),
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
      type({
        event_data_id: type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('ID of the event data to bookmark'),
        webhook_id: type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('ID of the associated connection'),
        label: type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Descriptive name of the bookmark'),
        'name?': type('string')
          .and(/^[A-z0-9-_]+$/)
          .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'))
          .describe('A unique, human-friendly name for the bookmark'),
        '+': 'reject',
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
    .input(type({ id: type('string').describe('Bookmark ID') }))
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
      type({
        id: type('string').describe('Bookmark ID'),
        'event_data_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('ID of the event data to bookmark'),
        'webhook_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('ID of the associated connection'),
        'label?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Descriptive name of the bookmark'),
        'name?': type('string')
          .and(/^[A-z0-9-_]+$/)
          .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'))
          .describe('A unique, human-friendly name for the bookmark'),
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
    .input(type({ id: type('string').describe('Bookmark ID') }))
    .output(DeletedBookmarkResponseSchema),
  getBookmarksIdRawBody: oc
    .route({
      method: 'GET',
      path: '/bookmarks/{id}/raw_body',
      tags: ['Bookmarks'],
      summary: 'Get a bookmark raw body data',
      successDescription: 'A request raw body data',
    })
    .input(type({ id: type('string').describe('Bookmark ID') }))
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
      type({
        id: type('string').describe('Bookmark ID'),
        'target?': type("'http' | 'cli'").describe('Bookmark target'),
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
                      (data, ctx) =>
                        [...data].length <= 155 || ctx.mustBe('at most 155 characters'),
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
    .output(DestinationSchema),
  getDestinationsId: oc
    .route({
      method: 'GET',
      path: '/destinations/{id}',
      tags: ['Destinations'],
      summary: 'Get a destination',
      successDescription: 'A single destination',
    })
    .input(type({ id: type('string').describe('Destination ID') }))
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
    .output(DestinationSchema),
  deleteDestinationsId: oc
    .route({
      method: 'DELETE',
      path: '/destinations/{id}',
      tags: ['Destinations'],
      summary: 'Delete a destination',
      successDescription: 'A single destination',
    })
    .input(type({ id: type('string') }))
    .output(type({ id: type('string').describe('ID of the destination'), '+': 'reject' })),
  putDestinationsIdDisable: oc
    .route({
      method: 'PUT',
      path: '/destinations/{id}/disable',
      tags: ['Destinations'],
      summary: 'Disable a destination',
      successDescription: 'A single destination',
    })
    .input(type({ id: type('string').describe('Destination ID') }))
    .output(DestinationSchema),
  putDestinationsIdArchive: oc
    .route({
      method: 'PUT',
      path: '/destinations/{id}/archive',
      tags: ['Destinations'],
      summary: 'Disable a destination',
      successDescription: 'A single destination',
    })
    .input(type({ id: type('string').describe('Destination ID') }))
    .output(DestinationSchema),
  putDestinationsIdEnable: oc
    .route({
      method: 'PUT',
      path: '/destinations/{id}/enable',
      tags: ['Destinations'],
      summary: 'Enable a destination',
      successDescription: 'A single destination',
    })
    .input(type({ id: type('string').describe('Destination ID') }))
    .output(DestinationSchema),
  putDestinationsIdUnarchive: oc
    .route({
      method: 'PUT',
      path: '/destinations/{id}/unarchive',
      tags: ['Destinations'],
      summary: 'Enable a destination',
      successDescription: 'A single destination',
    })
    .input(type({ id: type('string').describe('Destination ID') }))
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
      type({
        'cancelled_at?': type(
          type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
        )
          .or(OperatorsSchema)
          .describe('Filter by date the bulk retry was cancelled'),
        'completed_at?': type(
          type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
        )
          .or(OperatorsSchema)
          .describe('Filter by date the bulk retry completed'),
        'created_at?': type(
          type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
        )
          .or(OperatorsSchema)
          .describe('Filter by date the bulk retry was created'),
        'id?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('Bulk retry ID'),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                    )
                    .describe('Bulk retry ID'),
                ).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Filter by bulk retry IDs'),
        'query?': type({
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
                        (data, ctx) =>
                          [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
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
                        (data, ctx) =>
                          [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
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
                        (data, ctx) =>
                          [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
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
                        (data, ctx) =>
                          [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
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
          '+': 'reject',
        }).describe(
          'Filter for events to be included in the bulk retry, use query parameters of [Event](#events)',
        ),
        'query_partial_match?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allow partial filter match on query property'),
        'in_progress?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Indicates if the bulk retry is currently in progress'),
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
      type({
        'query?': type({
          'id?': type(
            type('string')
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
              .describe('Event ID'),
          )
            .or(
              type(
                type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  )
                  .describe('Event ID'),
              ).array(),
            )
            .describe('Filter by event IDs'),
          'status?': type(EventStatusSchema)
            .or(type(EventStatusSchema).array())
            .describe('Lifecyle status of the event'),
          'webhook_id?': type(
            type('string')
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
              .describe('Webhook ID'),
          )
            .or(
              type(
                type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  )
                  .describe('Webhook ID'),
              ).array(),
            )
            .describe('Filter by webhook connection IDs'),
          'destination_id?': type(
            type('string')
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
              .describe('Destination ID'),
          )
            .or(
              type(
                type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  )
                  .describe('Destination ID'),
              ).array(),
            )
            .describe('Filter by destination IDs'),
          'source_id?': type(
            type('string')
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
              .describe('Source ID'),
          )
            .or(
              type(
                type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  )
                  .describe('Source ID'),
              ).array(),
            )
            .describe('Filter by source IDs'),
          'attempts?': type('number.integer >= 0')
            .or(OperatorsSchema)
            .describe('Filter by number of attempts'),
          'response_status?': type(
            type(type('number.integer >= 200 & number.integer <= 600').or(OperatorsSchema)).or(
              type('number.integer >= 200 & number.integer <= 600').array(),
            ),
          )
            .or('null')
            .describe('Filter by HTTP response status code'),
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
          'error_code?': type(AttemptErrorCodesSchema)
            .or(type(AttemptErrorCodesSchema).array())
            .describe('Filter by error code code'),
          'cli_id?': type(
            type(
              type('string').or(type({ 'any?': 'boolean', 'all?': 'boolean', '+': 'reject' })),
            ).or('string[]'),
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
          'cli_user_id?': 'string | string[] | null',
          'issue_id?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
            ),
          ).or(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
            ).array(),
          ),
          'event_data_id?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
            ),
          ).or(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
            ).array(),
          ),
          'bulk_retry_id?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
            ),
          ).or(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
            ).array(),
          ),
          '+': 'reject',
        }).describe('Filter properties for the events to be included in the bulk retry'),
        '+': 'reject',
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
      type({
        'query?': type({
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
                        (data, ctx) =>
                          [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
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
                        (data, ctx) =>
                          [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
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
                        (data, ctx) =>
                          [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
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
                        (data, ctx) =>
                          [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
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
          '+': 'reject',
        }).describe('Filter properties for the events to be included in the bulk retry'),
      }),
    )
    .output(
      type({
        'estimated_batch?': type('number.integer | null').describe(
          'Number of batches required to complete the bulk retry',
        ),
        'estimated_count?': type('number.integer | null').describe(
          'Number of estimated events to be retried',
        ),
        'progress?': type(
          type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        )
          .or('null')
          .describe('Progression of the batch operations, values 0 - 1'),
        '+': 'reject',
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
    .input(type({ id: type('string').describe('Bulk retry ID') }))
    .output(BatchOperationSchema),
  postBulkEventsRetryIdCancel: oc
    .route({
      method: 'POST',
      path: '/bulk/events/retry/{id}/cancel',
      tags: ['Bulk retry events'],
      summary: 'Cancel an events bulk retry',
      successDescription: 'A single events bulk retry',
    })
    .input(type({ id: type('string').describe('Bulk retry ID') }))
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
                      (data, ctx) =>
                        [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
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
                      (data, ctx) =>
                        [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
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
                      (data, ctx) =>
                        [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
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
                      (data, ctx) =>
                        [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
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
    .output(EventPaginatedResultSchema),
  getEventsId: oc
    .route({
      method: 'GET',
      path: '/events/{id}',
      tags: ['Events'],
      summary: 'Get an event',
      successDescription: 'A single event',
    })
    .input(type({ id: type('string').describe('Event ID') }))
    .output(EventSchema),
  getEventsIdRawBody: oc
    .route({
      method: 'GET',
      path: '/events/{id}/raw_body',
      tags: ['Events'],
      summary: 'Get a event raw body data',
      successDescription: 'A request raw body data',
    })
    .input(type({ id: type('string').describe('Event ID') }))
    .output(RawBodySchema),
  postEventsIdRetry: oc
    .route({
      method: 'POST',
      path: '/events/{id}/retry',
      tags: ['Events'],
      summary: 'Retry an event',
      successDescription: 'Retried event with event attempt',
    })
    .input(type({ id: type('string').describe('Event ID') }))
    .output(RetriedEventSchema),
  putEventsIdMute: oc
    .route({
      method: 'PUT',
      path: '/events/{id}/mute',
      tags: ['Events'],
      summary: 'Mute an event',
      successDescription: 'A single event',
    })
    .input(type({ id: type('string').describe('Event ID') }))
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
      type({
        'cancelled_at?': type(
          type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
        )
          .or(OperatorsSchema)
          .describe('Filter by date the bulk retry was cancelled'),
        'completed_at?': type(
          type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
        )
          .or(OperatorsSchema)
          .describe('Filter by date the bulk retry completed'),
        'created_at?': type(
          type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
        )
          .or(OperatorsSchema)
          .describe('Filter by date the bulk retry was created'),
        'id?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('Bulk retry ID'),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                    )
                    .describe('Bulk retry ID'),
                ).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Filter by bulk retry IDs'),
        'query?': type({
          'cause?': type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('string').narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                ),
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                    ),
                  ).array(),
                ),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe('The cause of the ignored event'),
          'webhook_id?': type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('string').narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                ),
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                    ),
                  ).array(),
                ),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe('Connection ID of the ignored event'),
          'transformation_id?': type('string')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe(
              'The associated transformation ID (only applicable to the cause `TRANSFORMATION_FAILED`)',
            ),
          '+': 'reject',
        }).describe('Filter by the bulk retry ignored event query object'),
        'query_partial_match?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allow partial filter match on query property'),
        'in_progress?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Indicates if the bulk retry is currently in progress'),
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
      type({
        'query?': type({
          'cause?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
            ),
          )
            .or(
              type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                ),
              ).array(),
            )
            .describe('The cause of the ignored event'),
          'webhook_id?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
            ),
          )
            .or(
              type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                ),
              ).array(),
            )
            .describe('Connection ID of the ignored event'),
          'transformation_id?': type('string')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe(
              'The associated transformation ID (only applicable to the cause `TRANSFORMATION_FAILED`)',
            ),
          '+': 'reject',
        }).describe('Filter by the bulk retry ignored event query object'),
        '+': 'reject',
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
      type({
        'query?': type({
          'cause?': type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('string').narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                ),
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                    ),
                  ).array(),
                ),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe('The cause of the ignored event'),
          'webhook_id?': type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('string').narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                ),
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                    ),
                  ).array(),
                ),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe('Connection ID of the ignored event'),
          'transformation_id?': type('string')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe(
              'The associated transformation ID (only applicable to the cause `TRANSFORMATION_FAILED`)',
            ),
          '+': 'reject',
        }).describe('Filter by the bulk retry ignored event query object'),
      }),
    )
    .output(
      type({
        'estimated_batch?': type('number.integer | null').describe(
          'Number of batches required to complete the bulk retry',
        ),
        'estimated_count?': type('number.integer | null').describe(
          'Number of estimated events to be retried',
        ),
        'progress?': type(
          type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        )
          .or('null')
          .describe('Progression of the batch operations, values 0 - 1'),
        '+': 'reject',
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
    .input(type({ id: type('string').describe('Bulk retry ID') }))
    .output(BatchOperationSchema),
  postBulkIgnoredEventsRetryIdCancel: oc
    .route({
      method: 'POST',
      path: '/bulk/ignored-events/retry/{id}/cancel',
      tags: ['Bulk retry ignored events'],
      summary: 'Cancel an ignored events bulk retry',
      successDescription: 'A single ignored events bulk retry',
    })
    .input(type({ id: type('string').describe('Bulk retry ID') }))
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
      type({
        'label?': type('string').describe('The integration label'),
        'provider?': IntegrationProviderSchema,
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
      type({
        'label?': type('string').describe('Label of the integration'),
        'configs?': type(
          type(
            type(
              type(
                type(
                  type(type(HMACIntegrationConfigsSchema).or(APIKeyIntegrationConfigsSchema)).or(
                    HandledAPIKeyIntegrationConfigsSchema,
                  ),
                ).or(HandledHMACConfigsSchema),
              ).or(BasicAuthIntegrationConfigsSchema),
            ).or(ShopifyIntegrationConfigsSchema),
          ).or(VercelLogDrainsIntegrationConfigsSchema),
        )
          .or(type({ '+': 'reject' }))
          .describe('Decrypted Key/Value object of the associated configuration for that provider'),
        'provider?': IntegrationProviderSchema,
        'features?': type(IntegrationFeatureSchema)
          .array()
          .describe('List of features to enable (see features list above)'),
        '+': 'reject',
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
    .input(type({ id: type('string').describe('Integration ID') }))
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
      type({
        id: type('string').describe('Integration ID'),
        'label?': type('string').describe('Label of the integration'),
        'configs?': type(
          type(
            type(
              type(
                type(
                  type(type(HMACIntegrationConfigsSchema).or(APIKeyIntegrationConfigsSchema)).or(
                    HandledAPIKeyIntegrationConfigsSchema,
                  ),
                ).or(HandledHMACConfigsSchema),
              ).or(BasicAuthIntegrationConfigsSchema),
            ).or(ShopifyIntegrationConfigsSchema),
          ).or(VercelLogDrainsIntegrationConfigsSchema),
        )
          .or(type({ '+': 'reject' }))
          .describe('Decrypted Key/Value object of the associated configuration for that provider'),
        'provider?': IntegrationProviderSchema,
        'features?': type(IntegrationFeatureSchema)
          .array()
          .describe('List of features to enable (see features list above)'),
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
    .input(type({ id: type('string').describe('Integration ID') }))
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
      type({
        id: type('string').describe('Integration ID'),
        source_id: type('string').describe('Source ID'),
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
      type({
        id: type('string').describe('Integration ID'),
        source_id: type('string').describe('Source ID'),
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
          .describe('Filter by Issue IDs'),
        'issue_trigger_id?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('Issue trigger ID'),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                    )
                    .describe('Issue trigger ID'),
                ).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Filter by Issue trigger IDs'),
        'type?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type("'delivery' | 'transformation' | 'backpressure'").describe('Issue type'),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type("'delivery' | 'transformation' | 'backpressure'").describe('Issue type'),
                ).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Filter by Issue types'),
        'status?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type("'OPENED' | 'IGNORED' | 'ACKNOWLEDGED' | 'RESOLVED'").describe('Issue status'),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type("'OPENED' | 'IGNORED' | 'ACKNOWLEDGED' | 'RESOLVED'").describe(
                    'Issue status',
                  ),
                ).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Filter by Issue statuses'),
        'merged_with?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Issue ID'),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe('Issue ID')).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Filter by Merged Issue IDs'),
        'aggregation_keys?': type({
          'webhook_id?': type('unknown').pipe((data, ctx) => {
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
          'response_status?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    })
                    .pipe(
                      type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
                    ),
                ).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'error_code?': type('unknown').pipe((data, ctx) => {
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
          }),
          '+': 'reject',
        }).describe('Filter by aggregation keys'),
        'created_at?': type(
          type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
        )
          .or(OperatorsSchema)
          .describe('Filter by created dates'),
        'first_seen_at?': type(
          type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
        )
          .or(OperatorsSchema)
          .describe('Filter by first seen dates'),
        'last_seen_at?': type(
          type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
        )
          .or(OperatorsSchema)
          .describe('Filter by last seen dates'),
        'dismissed_at?': type(
          type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
        )
          .or(OperatorsSchema)
          .describe('Filter by dismissed dates'),
        'order_by?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type("'created_at' | 'first_seen_at' | 'last_seen_at' | 'opened_at' | 'status'"),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type(
                    "'created_at' | 'first_seen_at' | 'last_seen_at' | 'opened_at' | 'status'",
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
          .describe('Filter by Issue IDs'),
        'issue_trigger_id?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('Issue trigger ID'),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                    )
                    .describe('Issue trigger ID'),
                ).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Filter by Issue trigger IDs'),
        'type?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type("'delivery' | 'transformation' | 'backpressure'").describe('Issue type'),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type("'delivery' | 'transformation' | 'backpressure'").describe('Issue type'),
                ).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Filter by Issue types'),
        'status?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type("'OPENED' | 'IGNORED' | 'ACKNOWLEDGED' | 'RESOLVED'").describe('Issue status'),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type("'OPENED' | 'IGNORED' | 'ACKNOWLEDGED' | 'RESOLVED'").describe(
                    'Issue status',
                  ),
                ).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Filter by Issue statuses'),
        'merged_with?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string').describe('Issue ID'),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(type('string').describe('Issue ID')).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Filter by Merged Issue IDs'),
        'aggregation_keys?': type({
          'webhook_id?': type('unknown').pipe((data, ctx) => {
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
          'response_status?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    })
                    .pipe(
                      type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
                    ),
                ).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'error_code?': type('unknown').pipe((data, ctx) => {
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
          }),
          '+': 'reject',
        }).describe('Filter by aggregation keys'),
        'created_at?': type(
          type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
        )
          .or(OperatorsSchema)
          .describe('Filter by created dates'),
        'first_seen_at?': type(
          type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
        )
          .or(OperatorsSchema)
          .describe('Filter by first seen dates'),
        'last_seen_at?': type(
          type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
        )
          .or(OperatorsSchema)
          .describe('Filter by last seen dates'),
        'dismissed_at?': type(
          type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
        )
          .or(OperatorsSchema)
          .describe('Filter by dismissed dates'),
        'order_by?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type("'created_at' | 'first_seen_at' | 'last_seen_at' | 'opened_at' | 'status'"),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type(
                    "'created_at' | 'first_seen_at' | 'last_seen_at' | 'opened_at' | 'status'",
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
    .output(IssueCountSchema),
  getIssuesId: oc
    .route({
      method: 'GET',
      path: '/issues/{id}',
      tags: ['Issues'],
      summary: 'Get a single issue',
      successDescription: 'A single issue',
    })
    .input(type({ id: type('string').describe('Issue ID') }))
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
      type({
        id: type('string').describe('Issue ID'),
        status: type("'OPENED' | 'IGNORED' | 'ACKNOWLEDGED' | 'RESOLVED'").describe('New status'),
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
    .input(type({ id: type('string').describe('Issue ID') }))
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
      type({
        'id?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('Request ID'),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                    )
                    .describe('Request ID'),
                ).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Filter by requests IDs'),
        'status?': type("'accepted' | 'rejected'").describe('Filter by status'),
        'rejection_cause?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe((data, ctx) => {
              for (const branch of [
                RequestRejectionCauseSchema,
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(RequestRejectionCauseSchema).array(),
                ),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            }),
          )
            .or('null')
            .describe('Filter by rejection cause'),
        ),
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
                      (data, ctx) =>
                        [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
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
        'verified?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Filter by verification status'),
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
        'ignored_count?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              OperatorsSchema,
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                ).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Filter by count of ignored events'),
        'events_count?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              OperatorsSchema,
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                ).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Filter by count of events'),
        'ingested_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or(OperatorsSchema)
          .describe('Filter by event ingested date'),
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
        'include?': type("'data'"),
        'order_by?': type("'ingested_at' | 'created_at'").describe('Sort key'),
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
    .output(RequestPaginatedResultSchema),
  getRequestsId: oc
    .route({
      method: 'GET',
      path: '/requests/{id}',
      tags: ['Requests'],
      summary: 'Get a request',
      successDescription: 'A single request',
    })
    .input(type({ id: type('string').describe('Request ID') }))
    .output(RequestSchema),
  getRequestsIdRawBody: oc
    .route({
      method: 'GET',
      path: '/requests/{id}/raw_body',
      tags: ['Requests'],
      summary: 'Get a request raw body data',
      successDescription: 'A request raw body data',
    })
    .input(type({ id: type('string').describe('Request ID') }))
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
      type({
        id: type('string').describe('Request ID'),
        webhook_ids: type(
          type('string')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('Webhook ID'),
        )
          .array()
          .describe(
            'Subset of webhook_ids to re-run the event logic on. Useful to retry only specific ignored_events',
          ),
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
      type({
        id: type('string').describe('Request ID'),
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
                      (data, ctx) =>
                        [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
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
                      (data, ctx) =>
                        [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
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
                      (data, ctx) =>
                        [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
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
      type({
        id: type('string').describe('Request ID'),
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
      type({
        'cancelled_at?': type(
          type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
        )
          .or(OperatorsSchema)
          .describe('Filter by date the bulk retry was cancelled'),
        'completed_at?': type(
          type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
        )
          .or(OperatorsSchema)
          .describe('Filter by date the bulk retry completed'),
        'created_at?': type(
          type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
        )
          .or(OperatorsSchema)
          .describe('Filter by date the bulk retry was created'),
        'id?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type('string')
                .narrow(
                  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                )
                .describe('Bulk retry ID'),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                    )
                    .describe('Bulk retry ID'),
                ).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Filter by bulk retry IDs'),
        'in_progress?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Indicates if the bulk retry is currently in progress'),
        'query?': type({
          'id?': type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  )
                  .describe('Request ID'),
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                      )
                      .describe('Request ID'),
                  ).array(),
                ),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe('Filter by requests IDs'),
          'status?': type("'accepted' | 'rejected'").describe('Filter by status'),
          'rejection_cause?': type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe((data, ctx) => {
                for (const branch of [
                  RequestRejectionCauseSchema,
                  type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(RequestRejectionCauseSchema).array(),
                  ),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              }),
            )
              .or('null')
              .describe('Filter by rejection cause'),
          ),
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
                        (data, ctx) =>
                          [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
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
          'verified?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Filter by verification status'),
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
          'ignored_count?': type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 0'),
                OperatorsSchema,
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= 0'),
                  ).array(),
                ),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe('Filter by count of ignored events'),
          'events_count?': type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 0'),
                OperatorsSchema,
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= 0'),
                  ).array(),
                ),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe('Filter by count of events'),
          'ingested_at?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          )
            .or(OperatorsSchema)
            .describe('Filter by event ingested date'),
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
          'include?': "'data'",
          'order_by?': type("'ingested_at' | 'created_at'").describe('Sort key'),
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
          '+': 'reject',
        }).describe(
          'Filter properties for the events to be included in the bulk retry, use query parameters of [Requests](#requests)',
        ),
        'query_partial_match?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allow partial filter match on query property'),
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
      type({
        'query?': type({
          'id?': type(
            type('string')
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
              .describe('Request ID'),
          )
            .or(
              type(
                type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  )
                  .describe('Request ID'),
              ).array(),
            )
            .describe('Filter by requests IDs'),
          'status?': type("'accepted' | 'rejected'").describe('Filter by status'),
          'rejection_cause?': type(
            type(RequestRejectionCauseSchema).or(type(RequestRejectionCauseSchema).array()),
          )
            .or('null')
            .describe('Filter by rejection cause'),
          'source_id?': type(
            type('string')
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              )
              .describe('Source ID'),
          )
            .or(
              type(
                type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  )
                  .describe('Source ID'),
              ).array(),
            )
            .describe('Filter by source IDs'),
          'verified?': type('boolean').describe('Filter by verification status'),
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
          'ignored_count?': type(type('number.integer >= 0').or(OperatorsSchema))
            .or('number.integer >= 0[]')
            .describe('Filter by count of ignored events'),
          'events_count?': type(type('number.integer >= 0').or(OperatorsSchema))
            .or('number.integer >= 0[]')
            .describe('Filter by count of events'),
          'ingested_at?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          )
            .or(OperatorsSchema)
            .describe('Filter by event ingested date'),
          'bulk_retry_id?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
            ),
          ).or(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
            ).array(),
          ),
          '+': 'reject',
        }).describe(
          'Filter properties for the events to be included in the bulk retry, use query parameters of [Requests](#requests)',
        ),
        '+': 'reject',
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
      type({
        'query?': type({
          'id?': type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                  )
                  .describe('Request ID'),
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                      )
                      .describe('Request ID'),
                  ).array(),
                ),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe('Filter by requests IDs'),
          'status?': type("'accepted' | 'rejected'").describe('Filter by status'),
          'rejection_cause?': type('unknown').pipe(
            (data) => (data === 'null' ? null : data),
            type(
              type('unknown').pipe((data, ctx) => {
                for (const branch of [
                  RequestRejectionCauseSchema,
                  type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(RequestRejectionCauseSchema).array(),
                  ),
                ]) {
                  const out = branch(data)
                  if (!(out instanceof type.errors)) return out
                }
                return ctx.error('one of the members')
              }),
            )
              .or('null')
              .describe('Filter by rejection cause'),
          ),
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
                        (data, ctx) =>
                          [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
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
          'verified?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('Filter by verification status'),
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
          'ignored_count?': type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 0'),
                OperatorsSchema,
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= 0'),
                  ).array(),
                ),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe('Filter by count of ignored events'),
          'events_count?': type('unknown')
            .pipe((data, ctx) => {
              for (const branch of [
                type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= 0'),
                OperatorsSchema,
                type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= 0'),
                  ).array(),
                ),
              ]) {
                const out = branch(data)
                if (!(out instanceof type.errors)) return out
              }
              return ctx.error('one of the members')
            })
            .describe('Filter by count of events'),
          'ingested_at?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          )
            .or(OperatorsSchema)
            .describe('Filter by event ingested date'),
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
          '+': 'reject',
        }).describe(
          'Filter properties for the events to be included in the bulk retry, use query parameters of [Requests](#requests)',
        ),
      }),
    )
    .output(
      type({
        'estimated_batch?': type('number.integer | null').describe(
          'Number of batches required to complete the bulk retry',
        ),
        'estimated_count?': type('number.integer | null').describe(
          'Number of estimated events to be retried',
        ),
        'progress?': type(
          type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        )
          .or('null')
          .describe('Progression of the batch operations, values 0 - 1'),
        '+': 'reject',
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
    .input(type({ id: type('string').describe('Bulk retry ID') }))
    .output(BatchOperationSchema),
  postBulkRequestsRetryIdCancel: oc
    .route({
      method: 'POST',
      path: '/bulk/requests/retry/{id}/cancel',
      tags: ['Bulk retry requests'],
      summary: 'Cancel a requests bulk retry',
      successDescription: 'A single requests bulk retry',
    })
    .input(type({ id: type('string').describe('Bulk retry ID') }))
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
          .describe('Filter by source IDs'),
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
                      (data, ctx) =>
                        [...data].length <= 155 || ctx.mustBe('at most 155 characters'),
                    ),
                ).array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('The source name'),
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
          .describe('Date the source was disabled'),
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
      type({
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
      type({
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
      type({
        id: type('string').describe('Source ID'),
        'include?': type("'verification.configs'"),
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
      type({
        id: type('string').describe('Source ID'),
        'name?': type('string')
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
    .input(type({ id: type('string') }))
    .output(type({ id: type('string').describe('ID of the source'), '+': 'reject' })),
  putSourcesIdDisable: oc
    .route({
      method: 'PUT',
      path: '/sources/{id}/disable',
      tags: ['Sources'],
      summary: 'Disable a source',
      successDescription: 'A single source',
    })
    .input(type({ id: type('string').describe('Source ID') }))
    .output(SourceSchema),
  putSourcesIdArchive: oc
    .route({
      method: 'PUT',
      path: '/sources/{id}/archive',
      tags: ['Sources'],
      summary: 'Disable a source',
      successDescription: 'A single source',
    })
    .input(type({ id: type('string').describe('Source ID') }))
    .output(SourceSchema),
  putSourcesIdEnable: oc
    .route({
      method: 'PUT',
      path: '/sources/{id}/enable',
      tags: ['Sources'],
      summary: 'Enable a source',
      successDescription: 'A single source',
    })
    .input(type({ id: type('string').describe('Source ID') }))
    .output(SourceSchema),
  putSourcesIdUnarchive: oc
    .route({
      method: 'PUT',
      path: '/sources/{id}/unarchive',
      tags: ['Sources'],
      summary: 'Enable a source',
      successDescription: 'A single source',
    })
    .input(type({ id: type('string').describe('Source ID') }))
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
      type({
        'enabled?': type('boolean').describe(
          'Enable or disable webhook notifications on the project',
        ),
        'topics?': type(TopicsValueSchema)
          .array()
          .describe('List of topics to send notifications for'),
        'source_id?': type('string').describe('The Hookdeck Source to send the webhook to'),
        '+': 'reject',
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
    .input(type({ domain_id: type('string') }))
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
          .describe('Filter by transformation IDs'),
        'name?': type(
          type(
            type('string')
              .and(/^[A-z0-9-_]+$/)
              .narrow(
                (data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'),
              ),
          ).or('null'),
        )
          .or(OperatorsSchema)
          .describe('Filter by transformation name'),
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
      type({
        name: type('string')
          .and(/^[A-z0-9-_]+$/)
          .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'))
          .describe('A unique, human-friendly name for the transformation'),
        code: type('string').describe('JavaScript code to be executed as string'),
        'env?': type({})
          .narrow((data) => Object.values(data).every((value) => type('string').allows(value)))
          .describe('Key-value environment variables to be passed to the transformation'),
        '+': 'reject',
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
      type({
        name: type('string')
          .and(/^[A-z0-9-_]+$/)
          .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'))
          .describe('A unique, human-friendly name for the transformation'),
        code: type('string').describe('JavaScript code to be executed as string'),
        'env?': type({})
          .narrow((data) => Object.values(data).every((value) => type('string').allows(value)))
          .describe('Key-value environment variables to be passed to the transformation'),
        '+': 'reject',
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
    .input(type({ id: type('string').describe('Transformation ID') }))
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
      type({
        id: type('string').describe('Transformation ID'),
        'name?': type('string')
          .and(/^[A-z0-9-_]+$/)
          .narrow((data, ctx) => [...data].length <= 155 || ctx.mustBe('at most 155 characters'))
          .describe('A unique, human-friendly name for the transformation'),
        'code?': type('string').describe('JavaScript code to be executed'),
        'env?': type({})
          .narrow((data) => Object.values(data).every((value) => type('string').allows(value)))
          .describe('Key-value environment variables to be passed to the transformation'),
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
    .input(type({ id: type('string').describe('Transformation ID') }))
    .output(type({ id: type('string').describe('ID of the Transformation'), '+': 'reject' })),
  putTransformationsRun: oc
    .route({
      method: 'PUT',
      path: '/transformations/run',
      tags: ['Transformations'],
      summary: 'Test a transformation code',
      successDescription: 'Transformation run output',
    })
    .input(
      type({
        'env?': type({})
          .narrow((data) => Object.values(data).every((value) => type('string').allows(value)))
          .describe('Key-value environment variables to be passed to the transformation'),
        'webhook_id?': type('string').describe(
          'ID of the connection to use for the execution `context`',
        ),
        'code?': type('string').describe('JavaScript code to be executed'),
        'transformation_id?': type('string').describe('Transformation ID'),
        'request?': type({
          headers: type({})
            .narrow((data) => Object.values(data).every((value) => type('string').allows(value)))
            .describe('Headers of the request'),
          'body?': type(type({ '+': 'reject' }))
            .or('string')
            .describe('Body of the request'),
          'path?': type('string | null').describe('Path of the request'),
          'query?': type('string | null').describe(
            'String representation of the query params of the request',
          ),
          'parsed_query?': type({ '+': 'reject' }).describe(
            'JSON representation of the query params',
          ),
          '+': 'reject',
        }).describe('Request input to use for the transformation execution'),
        'event_id?': 'string',
        '+': 'reject',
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
      type({
        id: type('string').describe('Transformation ID'),
        'log_level?': type('unknown')
          .pipe((data, ctx) => {
            for (const branch of [
              type("'debug' | 'info' | 'warn' | 'error' | 'fatal' | null"),
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type("'debug' | 'info' | 'warn' | 'error' | 'fatal' | null").array(),
              ),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          })
          .describe('Log level of the execution'),
        'webhook_id?': type('unknown')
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
          .describe('ID of the connection the execution was run for'),
        'issue_id?': type('unknown')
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
          .describe('ID of the associated issue'),
        'created_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or(OperatorsSchema)
          .describe("ISO date of the transformation's execution"),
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
      type({
        id: type('string').describe('Transformation ID'),
        execution_id: type('string').describe('Execution ID'),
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
    ),
  getConnectionsId: oc
    .route({
      method: 'GET',
      path: '/connections/{id}',
      tags: ['Connections'],
      summary: 'Get a single connection',
      successDescription: 'A single connection',
    })
    .input(type({ id: type('string').describe('Connection ID') }))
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
    .output(ConnectionSchema),
  deleteConnectionsId: oc
    .route({
      method: 'DELETE',
      path: '/connections/{id}',
      tags: ['Connections'],
      summary: 'Delete a connection',
      successDescription: 'A single connection',
    })
    .input(type({ id: type('string') }))
    .output(type({ id: type('string').describe('ID of the connection'), '+': 'reject' })),
  putConnectionsIdDisable: oc
    .route({
      method: 'PUT',
      path: '/connections/{id}/disable',
      tags: ['Connections'],
      summary: 'Disable a connection',
      successDescription: 'A single connection',
    })
    .input(type({ id: type('string').describe('Connection ID') }))
    .output(ConnectionSchema),
  putConnectionsIdArchive: oc
    .route({
      method: 'PUT',
      path: '/connections/{id}/archive',
      tags: ['Connections'],
      summary: 'Disable a connection',
      successDescription: 'A single connection',
    })
    .input(type({ id: type('string').describe('Connection ID') }))
    .output(ConnectionSchema),
  putConnectionsIdEnable: oc
    .route({
      method: 'PUT',
      path: '/connections/{id}/enable',
      tags: ['Connections'],
      summary: 'Enable a connection',
      successDescription: 'A single connection',
    })
    .input(type({ id: type('string').describe('Connection ID') }))
    .output(ConnectionSchema),
  putConnectionsIdUnarchive: oc
    .route({
      method: 'PUT',
      path: '/connections/{id}/unarchive',
      tags: ['Connections'],
      summary: 'Enable a connection',
      successDescription: 'A single connection',
    })
    .input(type({ id: type('string').describe('Connection ID') }))
    .output(ConnectionSchema),
  putConnectionsIdPause: oc
    .route({
      method: 'PUT',
      path: '/connections/{id}/pause',
      tags: ['Connections'],
      summary: 'Pause a connection',
      successDescription: 'A single connection',
    })
    .input(type({ id: type('string').describe('Connection ID') }))
    .output(ConnectionSchema),
  putConnectionsIdUnpause: oc
    .route({
      method: 'PUT',
      path: '/connections/{id}/unpause',
      tags: ['Connections'],
      summary: 'Unpause a connection',
      successDescription: 'A single connection',
    })
    .input(type({ id: type('string').describe('Connection ID') }))
    .output(ConnectionSchema),
}
