import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('Filter by issue trigger name'),
          ),
        ),
        type: v.optional(
          v.union([
            IssueTypeSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(IssueTypeSchema),
            ),
          ]),
        ),
        disabled_at: v.optional(
          v.pipe(
            v.union([
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              OperatorsSchema,
            ]),
            v.description('Date when the issue trigger was disabled'),
          ),
        ),
        order_by: v.optional(
          v.pipe(
            v.union([
              v.picklist(['created_at', 'type']),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.picklist(['created_at', 'type'])),
                v.length(2),
              ),
            ]),
            v.description('Sort key(s)'),
          ),
        ),
        dir: v.optional(
          v.pipe(
            v.union([
              v.picklist(['asc', 'desc']),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.picklist(['asc', 'desc'])),
                v.length(2),
              ),
            ]),
            v.description('Sort direction(s)'),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 255 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(255),
            ),
            v.description('Result set size'),
          ),
        ),
        next: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The ID to provide in the query to get the next set of results'),
          ),
        ),
        prev: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The ID to provide in the query to get the previous set of results'),
          ),
        ),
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
      v.strictObject({
        type: IssueTypeSchema,
        configs: v.optional(
          v.pipe(
            v.union([
              IssueTriggerDeliveryConfigsSchema,
              IssueTriggerTransformationConfigsSchema,
              IssueTriggerBackpressureConfigsSchema,
            ]),
            v.description('Configuration object for the specific issue type selected'),
          ),
        ),
        channels: IssueTriggerChannelsSchema,
        name: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description('Optional unique name to use as reference when using the API'),
          ),
        ),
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
      v.strictObject({
        type: IssueTypeSchema,
        configs: v.optional(
          v.pipe(
            v.union([
              IssueTriggerDeliveryConfigsSchema,
              IssueTriggerTransformationConfigsSchema,
              IssueTriggerBackpressureConfigsSchema,
            ]),
            v.description('Configuration object for the specific issue type selected'),
          ),
        ),
        channels: IssueTriggerChannelsSchema,
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('Required unique name to use as reference when using the API'),
        ),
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
    .input(v.object({ id: v.pipe(v.string(), v.description('Issue trigger ID')) }))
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
      v.object({
        id: v.pipe(v.string(), v.description('Issue trigger ID')),
        configs: v.optional(
          v.pipe(
            v.union([
              IssueTriggerDeliveryConfigsSchema,
              IssueTriggerTransformationConfigsSchema,
              IssueTriggerBackpressureConfigsSchema,
            ]),
            v.description('Configuration object for the specific issue type selected'),
          ),
        ),
        channels: v.optional(IssueTriggerChannelsSchema),
        disabled_at: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Date when the issue trigger was disabled'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description('Optional unique name to use as reference when using the API'),
          ),
        ),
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
    .input(v.object({ id: v.pipe(v.string(), v.description('Issue trigger ID')) }))
    .output(DeletedIssueTriggerResponseSchema),
  putIssueTriggersIdDisable: oc
    .route({
      method: 'PUT',
      path: '/issue-triggers/{id}/disable',
      tags: ['Issue Triggers'],
      summary: 'Disable an issue trigger',
      successDescription: 'A single issue trigger',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('Issue trigger ID')) }))
    .output(IssueTriggerSchema),
  putIssueTriggersIdEnable: oc
    .route({
      method: 'PUT',
      path: '/issue-triggers/{id}/enable',
      tags: ['Issue Triggers'],
      summary: 'Enable an issue trigger',
      successDescription: 'A single issue trigger',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('Issue trigger ID')) }))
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
      v.object({
        event_id: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Event ID')),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Event ID')),
                ),
              ),
            ]),
            v.description('Event the attempt is associated with'),
          ),
        ),
        order_by: v.optional(
          v.pipe(
            v.union([
              v.literal('created_at'),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.literal('created_at')),
                v.length(2),
              ),
            ]),
            v.description('Sort key(s)'),
          ),
        ),
        dir: v.optional(
          v.pipe(
            v.union([
              v.picklist(['asc', 'desc']),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.picklist(['asc', 'desc'])),
                v.length(2),
              ),
            ]),
            v.description('Sort direction(s)'),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 255 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(255),
            ),
            v.description('Result set size'),
          ),
        ),
        next: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The ID to provide in the query to get the next set of results'),
          ),
        ),
        prev: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The ID to provide in the query to get the previous set of results'),
          ),
        ),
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
    .input(v.object({ id: v.pipe(v.string(), v.description('Attempt ID')) }))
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
      v.object({
        id: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Bookmark ID')),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Bookmark ID')),
                ),
              ),
            ]),
            v.description('Filter by bookmark IDs'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155)),
                v.description('Bookmark name'),
              ),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155)),
                    v.description('Bookmark name'),
                  ),
                ),
              ),
            ]),
            v.description('Filter by bookmark name'),
          ),
        ),
        webhook_id: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Connection ID')),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Connection ID')),
                ),
              ),
            ]),
            v.description('Filter by associated connection ID'),
          ),
        ),
        event_data_id: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Event Data ID')),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Event Data ID')),
                ),
              ),
            ]),
            v.description('Filter by associated event data ID'),
          ),
        ),
        label: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Bookmark label')),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Bookmark label')),
                ),
              ),
            ]),
            v.description('Filter by label'),
          ),
        ),
        last_used_at: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
                v.description('Last used date'),
              ),
              OperatorsSchema,
            ]),
            v.description('Filter by last used date'),
          ),
        ),
        order_by: v.optional(
          v.pipe(
            v.union([
              v.literal('created_at'),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.literal('created_at')),
                v.length(2),
              ),
            ]),
            v.description('Sort key(s)'),
          ),
        ),
        dir: v.optional(
          v.pipe(
            v.union([
              v.picklist(['asc', 'desc']),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.picklist(['asc', 'desc'])),
                v.length(2),
              ),
            ]),
            v.description('Sort direction(s)'),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 255 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(255),
            ),
            v.description('Result set size'),
          ),
        ),
        next: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The ID to provide in the query to get the next set of results'),
          ),
        ),
        prev: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The ID to provide in the query to get the previous set of results'),
          ),
        ),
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
      v.strictObject({
        event_data_id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('ID of the event data to bookmark'),
        ),
        webhook_id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('ID of the associated connection'),
        ),
        label: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('Descriptive name of the bookmark'),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155)),
            v.description('A unique, human-friendly name for the bookmark'),
          ),
        ),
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
    .input(v.object({ id: v.pipe(v.string(), v.description('Bookmark ID')) }))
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
      v.object({
        id: v.pipe(v.string(), v.description('Bookmark ID')),
        event_data_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('ID of the event data to bookmark'),
          ),
        ),
        webhook_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('ID of the associated connection'),
          ),
        ),
        label: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('Descriptive name of the bookmark'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155)),
            v.description('A unique, human-friendly name for the bookmark'),
          ),
        ),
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
    .input(v.object({ id: v.pipe(v.string(), v.description('Bookmark ID')) }))
    .output(DeletedBookmarkResponseSchema),
  getBookmarksIdRawBody: oc
    .route({
      method: 'GET',
      path: '/bookmarks/{id}/raw_body',
      tags: ['Bookmarks'],
      summary: 'Get a bookmark raw body data',
      successDescription: 'A request raw body data',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('Bookmark ID')) }))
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
      v.object({
        id: v.pipe(v.string(), v.description('Bookmark ID')),
        target: v.optional(v.pipe(v.picklist(['http', 'cli']), v.description('Bookmark target'))),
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
      v.object({
        id: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.string(), v.maxCodePoints(255)),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.maxCodePoints(255))),
              ),
            ]),
            v.description('Filter by destination IDs'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155)),
              OperatorsSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155))),
              ),
            ]),
            v.description('The destination name'),
          ),
        ),
        disabled: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Include disabled resources in the response'),
          ),
        ),
        disabled_at: v.optional(
          v.pipe(
            v.union([
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              OperatorsSchema,
            ]),
            v.description('Date the destination was disabled'),
          ),
        ),
        url: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.string(), v.url()),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.url())),
              ),
            ]),
            v.description('HTTP endpoint of the destination'),
          ),
        ),
        cli_path: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.string(), v.maxCodePoints(255)),
              v.partial(
                v.strictObject({
                  any: v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  all: v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                }),
              ),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.maxCodePoints(255))),
              ),
            ]),
            v.description('Path for the CLI destination'),
          ),
        ),
        order_by: v.optional(
          v.pipe(
            v.union([
              v.literal('created_at'),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.literal('created_at')),
                v.length(2),
              ),
            ]),
            v.description('Sort key(s)'),
          ),
        ),
        dir: v.optional(
          v.pipe(
            v.union([
              v.picklist(['asc', 'desc']),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.picklist(['asc', 'desc'])),
                v.length(2),
              ),
            ]),
            v.description('Sort direction(s)'),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 255 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(255),
            ),
            v.description('Result set size'),
          ),
        ),
        next: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The ID to provide in the query to get the next set of results'),
          ),
        ),
        prev: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The ID to provide in the query to get the previous set of results'),
          ),
        ),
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
      v.strictObject({
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155)),
          v.description('Name for the destination'),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
            v.description('Description for the destination'),
          ),
        ),
        url: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.url())),
            v.description('Endpoint of the destination'),
          ),
        ),
        cli_path: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Path for the CLI destination')),
        ),
        rate_limit: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'Limit of events to receive per period. Refered as Delivery Rate limit in the dashboard and documentation.',
            ),
          ),
        ),
        rate_limit_period: v.optional(
          v.pipe(
            v.nullable(v.picklist(['second', 'minute', 'hour', 'concurrent'])),
            v.description(
              'Period to rate limit events by. Refered as Delivery Rate period in the dashboard and documentation.',
            ),
          ),
        ),
        http_method: v.optional(DestinationHTTPMethodSchema),
        auth_method: v.optional(DestinationAuthMethodConfigSchema),
        path_forwarding_disabled: v.optional(v.boolean()),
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
      v.strictObject({
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155)),
          v.description('Name for the destination'),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
            v.description('Description for the destination'),
          ),
        ),
        url: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.url())),
            v.description('Endpoint of the destination'),
          ),
        ),
        cli_path: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Path for the CLI destination')),
        ),
        rate_limit: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'Limit of events to receive per period. Refered as Delivery Rate limit in the dashboard and documentation.',
            ),
          ),
        ),
        rate_limit_period: v.optional(
          v.pipe(
            v.nullable(v.picklist(['second', 'minute', 'hour', 'concurrent'])),
            v.description(
              'Period to rate limit events by. Refered as Delivery Rate period in the dashboard and documentation.',
            ),
          ),
        ),
        http_method: v.optional(DestinationHTTPMethodSchema),
        auth_method: v.optional(DestinationAuthMethodConfigSchema),
        path_forwarding_disabled: v.optional(v.boolean()),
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
    .input(v.object({ id: v.pipe(v.string(), v.description('Destination ID')) }))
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
      v.object({
        id: v.pipe(v.string(), v.description('Destination ID')),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155)),
            v.description('Name for the destination'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
            v.description('Description for the destination'),
          ),
        ),
        url: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.url())),
            v.description('Endpoint of the destination'),
          ),
        ),
        cli_path: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Path for the CLI destination')),
        ),
        rate_limit: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'Limit of events to receive per period. Refered as Delivery Rate limit in the dashboard and documentation.',
            ),
          ),
        ),
        rate_limit_period: v.optional(
          v.pipe(
            v.nullable(v.picklist(['second', 'minute', 'hour', 'concurrent'])),
            v.description(
              'Period to rate limit events by. Refered as Delivery Rate period in the dashboard and documentation.',
            ),
          ),
        ),
        http_method: v.optional(DestinationHTTPMethodSchema),
        auth_method: v.optional(DestinationAuthMethodConfigSchema),
        path_forwarding_disabled: v.optional(v.boolean()),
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
    .input(v.object({ id: v.string() }))
    .output(v.strictObject({ id: v.pipe(v.string(), v.description('ID of the destination')) })),
  putDestinationsIdDisable: oc
    .route({
      method: 'PUT',
      path: '/destinations/{id}/disable',
      tags: ['Destinations'],
      summary: 'Disable a destination',
      successDescription: 'A single destination',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('Destination ID')) }))
    .output(DestinationSchema),
  putDestinationsIdArchive: oc
    .route({
      method: 'PUT',
      path: '/destinations/{id}/archive',
      tags: ['Destinations'],
      summary: 'Disable a destination',
      successDescription: 'A single destination',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('Destination ID')) }))
    .output(DestinationSchema),
  putDestinationsIdEnable: oc
    .route({
      method: 'PUT',
      path: '/destinations/{id}/enable',
      tags: ['Destinations'],
      summary: 'Enable a destination',
      successDescription: 'A single destination',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('Destination ID')) }))
    .output(DestinationSchema),
  putDestinationsIdUnarchive: oc
    .route({
      method: 'PUT',
      path: '/destinations/{id}/unarchive',
      tags: ['Destinations'],
      summary: 'Enable a destination',
      successDescription: 'A single destination',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('Destination ID')) }))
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
      v.object({
        cancelled_at: v.optional(
          v.pipe(
            v.union([
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              OperatorsSchema,
            ]),
            v.description('Filter by date the bulk retry was cancelled'),
          ),
        ),
        completed_at: v.optional(
          v.pipe(
            v.union([
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              OperatorsSchema,
            ]),
            v.description('Filter by date the bulk retry completed'),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.union([
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              OperatorsSchema,
            ]),
            v.description('Filter by date the bulk retry was created'),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Bulk retry ID')),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Bulk retry ID')),
                ),
              ),
            ]),
            v.description('Filter by bulk retry IDs'),
          ),
        ),
        query: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                id: v.pipe(
                  v.union([
                    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Event ID')),
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Event ID')),
                      ),
                    ),
                  ]),
                  v.description('Filter by event IDs'),
                ),
                status: v.pipe(
                  v.union([
                    EventStatusSchema,
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(EventStatusSchema),
                    ),
                  ]),
                  v.description('Lifecyle status of the event'),
                ),
                webhook_id: v.pipe(
                  v.union([
                    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Webhook ID')),
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(255)),
                          v.description('Webhook ID'),
                        ),
                      ),
                    ),
                  ]),
                  v.description('Filter by webhook connection IDs'),
                ),
                destination_id: v.pipe(
                  v.union([
                    v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(255)),
                      v.description('Destination ID'),
                    ),
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(255)),
                          v.description('Destination ID'),
                        ),
                      ),
                    ),
                  ]),
                  v.description('Filter by destination IDs'),
                ),
                source_id: v.pipe(
                  v.union([
                    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Source ID')),
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(255)),
                          v.description('Source ID'),
                        ),
                      ),
                    ),
                  ]),
                  v.description('Filter by source IDs'),
                ),
                attempts: v.pipe(
                  v.union([
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 0 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(0),
                    ),
                    OperatorsSchema,
                  ]),
                  v.description('Filter by number of attempts'),
                ),
                response_status: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.nullable(
                      v.union([
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer', minimum: 200, maximum: 600 }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(200),
                          v.maxValue(600),
                        ),
                        OperatorsSchema,
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({ type: 'integer', minimum: 200, maximum: 600 }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                              v.minValue(200),
                              v.maxValue(600),
                            ),
                          ),
                        ),
                      ]),
                    ),
                  ),
                  v.description('Filter by HTTP response status code'),
                ),
                successful_at: v.pipe(
                  v.nullable(
                    v.union([
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      OperatorsSchema,
                    ]),
                  ),
                  v.description('Filter by `successful_at` date using a date operator'),
                ),
                created_at: v.pipe(
                  v.union([
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    OperatorsSchema,
                  ]),
                  v.description('Filter by `created_at` date using a date operator'),
                ),
                error_code: v.pipe(
                  v.union([
                    AttemptErrorCodesSchema,
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(AttemptErrorCodesSchema),
                    ),
                  ]),
                  v.description('Filter by error code code'),
                ),
                cli_id: v.pipe(
                  v.nullable(
                    v.union([
                      v.string(),
                      v.partial(
                        v.strictObject({
                          any: v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          all: v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                        }),
                      ),
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(v.string()),
                      ),
                    ]),
                  ),
                  v.description('Filter by CLI IDs. `?[any]=true` operator for any CLI.'),
                ),
                last_attempt_at: v.pipe(
                  v.nullable(
                    v.union([
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      OperatorsSchema,
                    ]),
                  ),
                  v.description('Filter by `last_attempt_at` date using a date operator'),
                ),
                search_term: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(3)),
                  v.description(
                    'URL Encoded string of the value to match partially to the body, headers, parsed_query or path',
                  ),
                ),
                headers: v.pipe(
                  v.union([v.string(), v.partial(v.strictObject({}))]),
                  v.description('URL Encoded string of the JSON to match to the data headers'),
                ),
                body: v.pipe(
                  v.union([v.string(), v.partial(v.strictObject({}))]),
                  v.description('URL Encoded string of the JSON to match to the data body'),
                ),
                parsed_query: v.pipe(
                  v.union([v.string(), v.partial(v.strictObject({}))]),
                  v.description(
                    'URL Encoded string of the JSON to match to the parsed query (JSON representation of the query)',
                  ),
                ),
                path: v.pipe(
                  v.string(),
                  v.description('URL Encoded string of the value to match partially to the path'),
                ),
                cli_user_id: v.nullable(
                  v.union([
                    v.string(),
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.string()),
                    ),
                  ]),
                ),
                issue_id: v.union([
                  v.pipe(v.string(), v.maxCodePoints(255)),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.maxCodePoints(255))),
                  ),
                ]),
                event_data_id: v.union([
                  v.pipe(v.string(), v.maxCodePoints(255)),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.maxCodePoints(255))),
                  ),
                ]),
                bulk_retry_id: v.union([
                  v.pipe(v.string(), v.maxCodePoints(255)),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.maxCodePoints(255))),
                  ),
                ]),
              }),
            ),
            v.description(
              'Filter for events to be included in the bulk retry, use query parameters of [Event](#events)',
            ),
          ),
        ),
        query_partial_match: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Allow partial filter match on query property'),
          ),
        ),
        in_progress: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Indicates if the bulk retry is currently in progress'),
          ),
        ),
        order_by: v.optional(
          v.pipe(
            v.union([
              v.literal('created_at'),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.literal('created_at')),
                v.length(2),
              ),
            ]),
            v.description('Sort key(s)'),
          ),
        ),
        dir: v.optional(
          v.pipe(
            v.union([
              v.picklist(['asc', 'desc']),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.picklist(['asc', 'desc'])),
                v.length(2),
              ),
            ]),
            v.description('Sort direction(s)'),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 255 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(255),
            ),
            v.description('Result set size'),
          ),
        ),
        next: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The ID to provide in the query to get the next set of results'),
          ),
        ),
        prev: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The ID to provide in the query to get the previous set of results'),
          ),
        ),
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
      v.partial(
        v.strictObject({
          query: v.pipe(
            v.partial(
              v.strictObject({
                id: v.pipe(
                  v.union([
                    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Event ID')),
                    v.array(
                      v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Event ID')),
                    ),
                  ]),
                  v.description('Filter by event IDs'),
                ),
                status: v.pipe(
                  v.union([EventStatusSchema, v.array(EventStatusSchema)]),
                  v.description('Lifecyle status of the event'),
                ),
                webhook_id: v.pipe(
                  v.union([
                    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Webhook ID')),
                    v.array(
                      v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Webhook ID')),
                    ),
                  ]),
                  v.description('Filter by webhook connection IDs'),
                ),
                destination_id: v.pipe(
                  v.union([
                    v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(255)),
                      v.description('Destination ID'),
                    ),
                    v.array(
                      v.pipe(
                        v.pipe(v.string(), v.maxCodePoints(255)),
                        v.description('Destination ID'),
                      ),
                    ),
                  ]),
                  v.description('Filter by destination IDs'),
                ),
                source_id: v.pipe(
                  v.union([
                    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Source ID')),
                    v.array(
                      v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Source ID')),
                    ),
                  ]),
                  v.description('Filter by source IDs'),
                ),
                attempts: v.pipe(
                  v.union([v.pipe(v.number(), v.integer(), v.minValue(0)), OperatorsSchema]),
                  v.description('Filter by number of attempts'),
                ),
                response_status: v.pipe(
                  v.nullable(
                    v.union([
                      v.pipe(v.number(), v.integer(), v.minValue(200), v.maxValue(600)),
                      OperatorsSchema,
                      v.array(v.pipe(v.number(), v.integer(), v.minValue(200), v.maxValue(600))),
                    ]),
                  ),
                  v.description('Filter by HTTP response status code'),
                ),
                successful_at: v.pipe(
                  v.nullable(
                    v.union([
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      OperatorsSchema,
                    ]),
                  ),
                  v.description('Filter by `successful_at` date using a date operator'),
                ),
                created_at: v.pipe(
                  v.union([
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    OperatorsSchema,
                  ]),
                  v.description('Filter by `created_at` date using a date operator'),
                ),
                error_code: v.pipe(
                  v.union([AttemptErrorCodesSchema, v.array(AttemptErrorCodesSchema)]),
                  v.description('Filter by error code code'),
                ),
                cli_id: v.pipe(
                  v.nullable(
                    v.union([
                      v.string(),
                      v.partial(v.strictObject({ any: v.boolean(), all: v.boolean() })),
                      v.array(v.string()),
                    ]),
                  ),
                  v.description('Filter by CLI IDs. `?[any]=true` operator for any CLI.'),
                ),
                last_attempt_at: v.pipe(
                  v.nullable(
                    v.union([
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      OperatorsSchema,
                    ]),
                  ),
                  v.description('Filter by `last_attempt_at` date using a date operator'),
                ),
                search_term: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(3)),
                  v.description(
                    'URL Encoded string of the value to match partially to the body, headers, parsed_query or path',
                  ),
                ),
                headers: v.pipe(
                  v.union([v.string(), v.partial(v.strictObject({}))]),
                  v.description('URL Encoded string of the JSON to match to the data headers'),
                ),
                body: v.pipe(
                  v.union([v.string(), v.partial(v.strictObject({}))]),
                  v.description('URL Encoded string of the JSON to match to the data body'),
                ),
                parsed_query: v.pipe(
                  v.union([v.string(), v.partial(v.strictObject({}))]),
                  v.description(
                    'URL Encoded string of the JSON to match to the parsed query (JSON representation of the query)',
                  ),
                ),
                path: v.pipe(
                  v.string(),
                  v.description('URL Encoded string of the value to match partially to the path'),
                ),
                cli_user_id: v.nullable(v.union([v.string(), v.array(v.string())])),
                issue_id: v.union([
                  v.pipe(v.string(), v.maxCodePoints(255)),
                  v.array(v.pipe(v.string(), v.maxCodePoints(255))),
                ]),
                event_data_id: v.union([
                  v.pipe(v.string(), v.maxCodePoints(255)),
                  v.array(v.pipe(v.string(), v.maxCodePoints(255))),
                ]),
                bulk_retry_id: v.union([
                  v.pipe(v.string(), v.maxCodePoints(255)),
                  v.array(v.pipe(v.string(), v.maxCodePoints(255))),
                ]),
              }),
            ),
            v.description('Filter properties for the events to be included in the bulk retry'),
          ),
        }),
      ),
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
      v.object({
        query: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                id: v.pipe(
                  v.union([
                    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Event ID')),
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Event ID')),
                      ),
                    ),
                  ]),
                  v.description('Filter by event IDs'),
                ),
                status: v.pipe(
                  v.union([
                    EventStatusSchema,
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(EventStatusSchema),
                    ),
                  ]),
                  v.description('Lifecyle status of the event'),
                ),
                webhook_id: v.pipe(
                  v.union([
                    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Webhook ID')),
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(255)),
                          v.description('Webhook ID'),
                        ),
                      ),
                    ),
                  ]),
                  v.description('Filter by webhook connection IDs'),
                ),
                destination_id: v.pipe(
                  v.union([
                    v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(255)),
                      v.description('Destination ID'),
                    ),
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(255)),
                          v.description('Destination ID'),
                        ),
                      ),
                    ),
                  ]),
                  v.description('Filter by destination IDs'),
                ),
                source_id: v.pipe(
                  v.union([
                    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Source ID')),
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(255)),
                          v.description('Source ID'),
                        ),
                      ),
                    ),
                  ]),
                  v.description('Filter by source IDs'),
                ),
                attempts: v.pipe(
                  v.union([
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 0 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(0),
                    ),
                    OperatorsSchema,
                  ]),
                  v.description('Filter by number of attempts'),
                ),
                response_status: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.nullable(
                      v.union([
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer', minimum: 200, maximum: 600 }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(200),
                          v.maxValue(600),
                        ),
                        OperatorsSchema,
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({ type: 'integer', minimum: 200, maximum: 600 }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                              v.minValue(200),
                              v.maxValue(600),
                            ),
                          ),
                        ),
                      ]),
                    ),
                  ),
                  v.description('Filter by HTTP response status code'),
                ),
                successful_at: v.pipe(
                  v.nullable(
                    v.union([
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      OperatorsSchema,
                    ]),
                  ),
                  v.description('Filter by `successful_at` date using a date operator'),
                ),
                created_at: v.pipe(
                  v.union([
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    OperatorsSchema,
                  ]),
                  v.description('Filter by `created_at` date using a date operator'),
                ),
                error_code: v.pipe(
                  v.union([
                    AttemptErrorCodesSchema,
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(AttemptErrorCodesSchema),
                    ),
                  ]),
                  v.description('Filter by error code code'),
                ),
                cli_id: v.pipe(
                  v.nullable(
                    v.union([
                      v.string(),
                      v.partial(
                        v.strictObject({
                          any: v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          all: v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                        }),
                      ),
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(v.string()),
                      ),
                    ]),
                  ),
                  v.description('Filter by CLI IDs. `?[any]=true` operator for any CLI.'),
                ),
                last_attempt_at: v.pipe(
                  v.nullable(
                    v.union([
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      OperatorsSchema,
                    ]),
                  ),
                  v.description('Filter by `last_attempt_at` date using a date operator'),
                ),
                search_term: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(3)),
                  v.description(
                    'URL Encoded string of the value to match partially to the body, headers, parsed_query or path',
                  ),
                ),
                headers: v.pipe(
                  v.union([v.string(), v.partial(v.strictObject({}))]),
                  v.description('URL Encoded string of the JSON to match to the data headers'),
                ),
                body: v.pipe(
                  v.union([v.string(), v.partial(v.strictObject({}))]),
                  v.description('URL Encoded string of the JSON to match to the data body'),
                ),
                parsed_query: v.pipe(
                  v.union([v.string(), v.partial(v.strictObject({}))]),
                  v.description(
                    'URL Encoded string of the JSON to match to the parsed query (JSON representation of the query)',
                  ),
                ),
                path: v.pipe(
                  v.string(),
                  v.description('URL Encoded string of the value to match partially to the path'),
                ),
                cli_user_id: v.nullable(
                  v.union([
                    v.string(),
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.string()),
                    ),
                  ]),
                ),
                issue_id: v.union([
                  v.pipe(v.string(), v.maxCodePoints(255)),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.maxCodePoints(255))),
                  ),
                ]),
                event_data_id: v.union([
                  v.pipe(v.string(), v.maxCodePoints(255)),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.maxCodePoints(255))),
                  ),
                ]),
                bulk_retry_id: v.union([
                  v.pipe(v.string(), v.maxCodePoints(255)),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.maxCodePoints(255))),
                  ),
                ]),
              }),
            ),
            v.description('Filter properties for the events to be included in the bulk retry'),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.strictObject({
          estimated_batch: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('Number of batches required to complete the bulk retry'),
          ),
          estimated_count: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('Number of estimated events to be retried'),
          ),
          progress: v.pipe(
            v.nullable(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
            ),
            v.description('Progression of the batch operations, values 0 - 1'),
          ),
        }),
      ),
    ),
  getBulkEventsRetryId: oc
    .route({
      method: 'GET',
      path: '/bulk/events/retry/{id}',
      tags: ['Bulk retry events'],
      summary: 'Get an events bulk retry',
      successDescription: 'A single events bulk retry',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('Bulk retry ID')) }))
    .output(BatchOperationSchema),
  postBulkEventsRetryIdCancel: oc
    .route({
      method: 'POST',
      path: '/bulk/events/retry/{id}/cancel',
      tags: ['Bulk retry events'],
      summary: 'Cancel an events bulk retry',
      successDescription: 'A single events bulk retry',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('Bulk retry ID')) }))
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
      v.object({
        id: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Event ID')),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Event ID')),
                ),
              ),
            ]),
            v.description('Filter by event IDs'),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.union([
              EventStatusSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(EventStatusSchema),
              ),
            ]),
            v.description('Lifecyle status of the event'),
          ),
        ),
        webhook_id: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Webhook ID')),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Webhook ID')),
                ),
              ),
            ]),
            v.description('Filter by webhook connection IDs'),
          ),
        ),
        destination_id: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Destination ID')),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Destination ID')),
                ),
              ),
            ]),
            v.description('Filter by destination IDs'),
          ),
        ),
        source_id: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Source ID')),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Source ID')),
                ),
              ),
            ]),
            v.description('Filter by source IDs'),
          ),
        ),
        attempts: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              OperatorsSchema,
            ]),
            v.description('Filter by number of attempts'),
          ),
        ),
        response_status: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 200, maximum: 600 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(200),
                    v.maxValue(600),
                  ),
                  OperatorsSchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: 200, maximum: 600 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(200),
                        v.maxValue(600),
                      ),
                    ),
                  ),
                ]),
              ),
            ),
            v.description('Filter by HTTP response status code'),
          ),
        ),
        successful_at: v.optional(
          v.pipe(
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                OperatorsSchema,
              ]),
            ),
            v.description('Filter by `successful_at` date using a date operator'),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              OperatorsSchema,
            ]),
            v.description('Filter by `created_at` date using a date operator'),
          ),
        ),
        error_code: v.optional(
          v.pipe(
            v.union([
              AttemptErrorCodesSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(AttemptErrorCodesSchema),
              ),
            ]),
            v.description('Filter by error code code'),
          ),
        ),
        cli_id: v.optional(
          v.pipe(
            v.nullable(
              v.union([
                v.string(),
                v.partial(
                  v.strictObject({
                    any: v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    all: v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                  }),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
            ),
            v.description('Filter by CLI IDs. `?[any]=true` operator for any CLI.'),
          ),
        ),
        last_attempt_at: v.optional(
          v.pipe(
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                OperatorsSchema,
              ]),
            ),
            v.description('Filter by `last_attempt_at` date using a date operator'),
          ),
        ),
        search_term: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(3)),
            v.description(
              'URL Encoded string of the value to match partially to the body, headers, parsed_query or path',
            ),
          ),
        ),
        headers: v.optional(
          v.pipe(
            v.union([v.string(), v.partial(v.strictObject({}))]),
            v.description('URL Encoded string of the JSON to match to the data headers'),
          ),
        ),
        body: v.optional(
          v.pipe(
            v.union([v.string(), v.partial(v.strictObject({}))]),
            v.description('URL Encoded string of the JSON to match to the data body'),
          ),
        ),
        parsed_query: v.optional(
          v.pipe(
            v.union([v.string(), v.partial(v.strictObject({}))]),
            v.description(
              'URL Encoded string of the JSON to match to the parsed query (JSON representation of the query)',
            ),
          ),
        ),
        path: v.optional(
          v.pipe(
            v.string(),
            v.description('URL Encoded string of the value to match partially to the path'),
          ),
        ),
        cli_user_id: v.optional(
          v.nullable(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
          ),
        ),
        issue_id: v.optional(
          v.union([
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.maxCodePoints(255))),
            ),
          ]),
        ),
        event_data_id: v.optional(
          v.union([
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.maxCodePoints(255))),
            ),
          ]),
        ),
        bulk_retry_id: v.optional(
          v.union([
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.maxCodePoints(255))),
            ),
          ]),
        ),
        include: v.optional(
          v.pipe(v.literal('data'), v.description('Include the data object in the event model')),
        ),
        order_by: v.optional(
          v.pipe(v.picklist(['last_attempt_at', 'created_at']), v.description('Sort key')),
        ),
        dir: v.optional(v.pipe(v.picklist(['asc', 'desc']), v.description('Sort direction'))),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 255 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(255),
            ),
            v.description('Result set size'),
          ),
        ),
        next: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The ID to provide in the query to get the next set of results'),
          ),
        ),
        prev: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The ID to provide in the query to get the previous set of results'),
          ),
        ),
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
    .input(v.object({ id: v.pipe(v.string(), v.description('Event ID')) }))
    .output(EventSchema),
  getEventsIdRawBody: oc
    .route({
      method: 'GET',
      path: '/events/{id}/raw_body',
      tags: ['Events'],
      summary: 'Get a event raw body data',
      successDescription: 'A request raw body data',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('Event ID')) }))
    .output(RawBodySchema),
  postEventsIdRetry: oc
    .route({
      method: 'POST',
      path: '/events/{id}/retry',
      tags: ['Events'],
      summary: 'Retry an event',
      successDescription: 'Retried event with event attempt',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('Event ID')) }))
    .output(RetriedEventSchema),
  putEventsIdMute: oc
    .route({
      method: 'PUT',
      path: '/events/{id}/mute',
      tags: ['Events'],
      summary: 'Mute an event',
      successDescription: 'A single event',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('Event ID')) }))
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
      v.object({
        cancelled_at: v.optional(
          v.pipe(
            v.union([
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              OperatorsSchema,
            ]),
            v.description('Filter by date the bulk retry was cancelled'),
          ),
        ),
        completed_at: v.optional(
          v.pipe(
            v.union([
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              OperatorsSchema,
            ]),
            v.description('Filter by date the bulk retry completed'),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.union([
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              OperatorsSchema,
            ]),
            v.description('Filter by date the bulk retry was created'),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Bulk retry ID')),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Bulk retry ID')),
                ),
              ),
            ]),
            v.description('Filter by bulk retry IDs'),
          ),
        ),
        query: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                cause: v.pipe(
                  v.union([
                    v.pipe(v.string(), v.maxCodePoints(255)),
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.pipe(v.string(), v.maxCodePoints(255))),
                    ),
                  ]),
                  v.description('The cause of the ignored event'),
                ),
                webhook_id: v.pipe(
                  v.union([
                    v.pipe(v.string(), v.maxCodePoints(255)),
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.pipe(v.string(), v.maxCodePoints(255))),
                    ),
                  ]),
                  v.description('Connection ID of the ignored event'),
                ),
                transformation_id: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(255)),
                  v.description(
                    'The associated transformation ID (only applicable to the cause `TRANSFORMATION_FAILED`)',
                  ),
                ),
              }),
            ),
            v.description('Filter by the bulk retry ignored event query object'),
          ),
        ),
        query_partial_match: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Allow partial filter match on query property'),
          ),
        ),
        in_progress: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Indicates if the bulk retry is currently in progress'),
          ),
        ),
        order_by: v.optional(
          v.pipe(
            v.union([
              v.literal('created_at'),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.literal('created_at')),
                v.length(2),
              ),
            ]),
            v.description('Sort key(s)'),
          ),
        ),
        dir: v.optional(
          v.pipe(
            v.union([
              v.picklist(['asc', 'desc']),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.picklist(['asc', 'desc'])),
                v.length(2),
              ),
            ]),
            v.description('Sort direction(s)'),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 255 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(255),
            ),
            v.description('Result set size'),
          ),
        ),
        next: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The ID to provide in the query to get the next set of results'),
          ),
        ),
        prev: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The ID to provide in the query to get the previous set of results'),
          ),
        ),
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
      v.partial(
        v.strictObject({
          query: v.pipe(
            v.partial(
              v.strictObject({
                cause: v.pipe(
                  v.union([
                    v.pipe(v.string(), v.maxCodePoints(255)),
                    v.array(v.pipe(v.string(), v.maxCodePoints(255))),
                  ]),
                  v.description('The cause of the ignored event'),
                ),
                webhook_id: v.pipe(
                  v.union([
                    v.pipe(v.string(), v.maxCodePoints(255)),
                    v.array(v.pipe(v.string(), v.maxCodePoints(255))),
                  ]),
                  v.description('Connection ID of the ignored event'),
                ),
                transformation_id: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(255)),
                  v.description(
                    'The associated transformation ID (only applicable to the cause `TRANSFORMATION_FAILED`)',
                  ),
                ),
              }),
            ),
            v.description('Filter by the bulk retry ignored event query object'),
          ),
        }),
      ),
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
      v.object({
        query: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                cause: v.pipe(
                  v.union([
                    v.pipe(v.string(), v.maxCodePoints(255)),
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.pipe(v.string(), v.maxCodePoints(255))),
                    ),
                  ]),
                  v.description('The cause of the ignored event'),
                ),
                webhook_id: v.pipe(
                  v.union([
                    v.pipe(v.string(), v.maxCodePoints(255)),
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.pipe(v.string(), v.maxCodePoints(255))),
                    ),
                  ]),
                  v.description('Connection ID of the ignored event'),
                ),
                transformation_id: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(255)),
                  v.description(
                    'The associated transformation ID (only applicable to the cause `TRANSFORMATION_FAILED`)',
                  ),
                ),
              }),
            ),
            v.description('Filter by the bulk retry ignored event query object'),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.strictObject({
          estimated_batch: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('Number of batches required to complete the bulk retry'),
          ),
          estimated_count: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('Number of estimated events to be retried'),
          ),
          progress: v.pipe(
            v.nullable(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
            ),
            v.description('Progression of the batch operations, values 0 - 1'),
          ),
        }),
      ),
    ),
  getBulkIgnoredEventsRetryId: oc
    .route({
      method: 'GET',
      path: '/bulk/ignored-events/retry/{id}',
      tags: ['Bulk retry ignored events'],
      summary: 'Get an ignored events bulk retry',
      successDescription: 'A single ignored events bulk retry',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('Bulk retry ID')) }))
    .output(BatchOperationSchema),
  postBulkIgnoredEventsRetryIdCancel: oc
    .route({
      method: 'POST',
      path: '/bulk/ignored-events/retry/{id}/cancel',
      tags: ['Bulk retry ignored events'],
      summary: 'Cancel an ignored events bulk retry',
      successDescription: 'A single ignored events bulk retry',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('Bulk retry ID')) }))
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
      v.object({
        label: v.optional(v.pipe(v.string(), v.description('The integration label'))),
        provider: v.optional(IntegrationProviderSchema),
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
      v.partial(
        v.strictObject({
          label: v.pipe(v.string(), v.description('Label of the integration')),
          configs: v.pipe(
            v.union([
              HMACIntegrationConfigsSchema,
              APIKeyIntegrationConfigsSchema,
              HandledAPIKeyIntegrationConfigsSchema,
              HandledHMACConfigsSchema,
              BasicAuthIntegrationConfigsSchema,
              ShopifyIntegrationConfigsSchema,
              VercelLogDrainsIntegrationConfigsSchema,
              v.partial(v.strictObject({})),
            ]),
            v.description(
              'Decrypted Key/Value object of the associated configuration for that provider',
            ),
          ),
          provider: IntegrationProviderSchema,
          features: v.pipe(
            v.array(IntegrationFeatureSchema),
            v.description('List of features to enable (see features list above)'),
          ),
        }),
      ),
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
    .input(v.object({ id: v.pipe(v.string(), v.description('Integration ID')) }))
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
      v.object({
        id: v.pipe(v.string(), v.description('Integration ID')),
        label: v.optional(v.pipe(v.string(), v.description('Label of the integration'))),
        configs: v.optional(
          v.pipe(
            v.union([
              HMACIntegrationConfigsSchema,
              APIKeyIntegrationConfigsSchema,
              HandledAPIKeyIntegrationConfigsSchema,
              HandledHMACConfigsSchema,
              BasicAuthIntegrationConfigsSchema,
              ShopifyIntegrationConfigsSchema,
              VercelLogDrainsIntegrationConfigsSchema,
              v.partial(v.strictObject({})),
            ]),
            v.description(
              'Decrypted Key/Value object of the associated configuration for that provider',
            ),
          ),
        ),
        provider: v.optional(IntegrationProviderSchema),
        features: v.optional(
          v.pipe(
            v.array(IntegrationFeatureSchema),
            v.description('List of features to enable (see features list above)'),
          ),
        ),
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
    .input(v.object({ id: v.pipe(v.string(), v.description('Integration ID')) }))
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
      v.object({
        id: v.pipe(v.string(), v.description('Integration ID')),
        source_id: v.pipe(v.string(), v.description('Source ID')),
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
      v.object({
        id: v.pipe(v.string(), v.description('Integration ID')),
        source_id: v.pipe(v.string(), v.description('Source ID')),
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
      v.object({
        id: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(255)),
                v.metadata({ examples: ['iss_YXKv5OdJXCiVwkPhGy'] }),
              ),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(255)),
                    v.metadata({ examples: ['iss_YXKv5OdJXCiVwkPhGy'] }),
                  ),
                ),
              ),
            ]),
            v.description('Filter by Issue IDs'),
          ),
        ),
        issue_trigger_id: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(255)),
                v.description('Issue trigger ID'),
                v.metadata({ examples: ['it_BXKv5OdJXCiVwkPhGy'] }),
              ),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(255)),
                    v.description('Issue trigger ID'),
                    v.metadata({ examples: ['it_BXKv5OdJXCiVwkPhGy'] }),
                  ),
                ),
              ),
            ]),
            v.description('Filter by Issue trigger IDs'),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.picklist(['delivery', 'transformation', 'backpressure']),
                v.description('Issue type'),
                v.metadata({ examples: ['delivery'] }),
              ),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.picklist(['delivery', 'transformation', 'backpressure']),
                    v.description('Issue type'),
                    v.metadata({ examples: ['delivery'] }),
                  ),
                ),
              ),
            ]),
            v.description('Filter by Issue types'),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.picklist(['OPENED', 'IGNORED', 'ACKNOWLEDGED', 'RESOLVED']),
                v.description('Issue status'),
                v.metadata({ examples: ['OPENED'] }),
              ),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.picklist(['OPENED', 'IGNORED', 'ACKNOWLEDGED', 'RESOLVED']),
                    v.description('Issue status'),
                    v.metadata({ examples: ['OPENED'] }),
                  ),
                ),
              ),
            ]),
            v.description('Filter by Issue statuses'),
          ),
        ),
        merged_with: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.description('Issue ID'),
                v.metadata({ examples: ['iss_AXKv3OdJXCiKlkPhDz'] }),
              ),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.string(),
                    v.description('Issue ID'),
                    v.metadata({ examples: ['iss_AXKv3OdJXCiKlkPhDz'] }),
                  ),
                ),
              ),
            ]),
            v.description('Filter by Merged Issue IDs'),
          ),
        ),
        aggregation_keys: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                webhook_id: v.union([
                  v.string(),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                ]),
                response_status: v.union([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({
                      type: 'number',
                      minimum: -3.4028234663852886e38,
                      maximum: 3.4028234663852886e38,
                    }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({
                          type: 'number',
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                    ),
                  ),
                ]),
                error_code: v.union([
                  AttemptErrorCodesSchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(AttemptErrorCodesSchema),
                  ),
                ]),
              }),
            ),
            v.description('Filter by aggregation keys'),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.union([
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              OperatorsSchema,
            ]),
            v.description('Filter by created dates'),
          ),
        ),
        first_seen_at: v.optional(
          v.pipe(
            v.union([
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              OperatorsSchema,
            ]),
            v.description('Filter by first seen dates'),
          ),
        ),
        last_seen_at: v.optional(
          v.pipe(
            v.union([
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              OperatorsSchema,
            ]),
            v.description('Filter by last seen dates'),
          ),
        ),
        dismissed_at: v.optional(
          v.pipe(
            v.union([
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              OperatorsSchema,
            ]),
            v.description('Filter by dismissed dates'),
          ),
        ),
        order_by: v.optional(
          v.pipe(
            v.union([
              v.picklist(['created_at', 'first_seen_at', 'last_seen_at', 'opened_at', 'status']),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.picklist([
                    'created_at',
                    'first_seen_at',
                    'last_seen_at',
                    'opened_at',
                    'status',
                  ]),
                ),
                v.length(2),
              ),
            ]),
            v.description('Sort key(s)'),
          ),
        ),
        dir: v.optional(
          v.pipe(
            v.union([
              v.picklist(['asc', 'desc']),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.picklist(['asc', 'desc'])),
                v.length(2),
              ),
            ]),
            v.description('Sort direction(s)'),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 255 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(255),
            ),
            v.description('Result set size'),
          ),
        ),
        next: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The ID to provide in the query to get the next set of results'),
          ),
        ),
        prev: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The ID to provide in the query to get the previous set of results'),
          ),
        ),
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
      v.object({
        id: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(255)),
                v.metadata({ examples: ['iss_YXKv5OdJXCiVwkPhGy'] }),
              ),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(255)),
                    v.metadata({ examples: ['iss_YXKv5OdJXCiVwkPhGy'] }),
                  ),
                ),
              ),
            ]),
            v.description('Filter by Issue IDs'),
          ),
        ),
        issue_trigger_id: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(255)),
                v.description('Issue trigger ID'),
                v.metadata({ examples: ['it_BXKv5OdJXCiVwkPhGy'] }),
              ),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(255)),
                    v.description('Issue trigger ID'),
                    v.metadata({ examples: ['it_BXKv5OdJXCiVwkPhGy'] }),
                  ),
                ),
              ),
            ]),
            v.description('Filter by Issue trigger IDs'),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.picklist(['delivery', 'transformation', 'backpressure']),
                v.description('Issue type'),
                v.metadata({ examples: ['delivery'] }),
              ),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.picklist(['delivery', 'transformation', 'backpressure']),
                    v.description('Issue type'),
                    v.metadata({ examples: ['delivery'] }),
                  ),
                ),
              ),
            ]),
            v.description('Filter by Issue types'),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.picklist(['OPENED', 'IGNORED', 'ACKNOWLEDGED', 'RESOLVED']),
                v.description('Issue status'),
                v.metadata({ examples: ['OPENED'] }),
              ),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.picklist(['OPENED', 'IGNORED', 'ACKNOWLEDGED', 'RESOLVED']),
                    v.description('Issue status'),
                    v.metadata({ examples: ['OPENED'] }),
                  ),
                ),
              ),
            ]),
            v.description('Filter by Issue statuses'),
          ),
        ),
        merged_with: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.description('Issue ID'),
                v.metadata({ examples: ['iss_AXKv3OdJXCiKlkPhDz'] }),
              ),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.string(),
                    v.description('Issue ID'),
                    v.metadata({ examples: ['iss_AXKv3OdJXCiKlkPhDz'] }),
                  ),
                ),
              ),
            ]),
            v.description('Filter by Merged Issue IDs'),
          ),
        ),
        aggregation_keys: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                webhook_id: v.union([
                  v.string(),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                ]),
                response_status: v.union([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({
                      type: 'number',
                      minimum: -3.4028234663852886e38,
                      maximum: 3.4028234663852886e38,
                    }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({
                          type: 'number',
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                    ),
                  ),
                ]),
                error_code: v.union([
                  AttemptErrorCodesSchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(AttemptErrorCodesSchema),
                  ),
                ]),
              }),
            ),
            v.description('Filter by aggregation keys'),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.union([
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              OperatorsSchema,
            ]),
            v.description('Filter by created dates'),
          ),
        ),
        first_seen_at: v.optional(
          v.pipe(
            v.union([
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              OperatorsSchema,
            ]),
            v.description('Filter by first seen dates'),
          ),
        ),
        last_seen_at: v.optional(
          v.pipe(
            v.union([
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              OperatorsSchema,
            ]),
            v.description('Filter by last seen dates'),
          ),
        ),
        dismissed_at: v.optional(
          v.pipe(
            v.union([
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              OperatorsSchema,
            ]),
            v.description('Filter by dismissed dates'),
          ),
        ),
        order_by: v.optional(
          v.pipe(
            v.union([
              v.picklist(['created_at', 'first_seen_at', 'last_seen_at', 'opened_at', 'status']),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.picklist([
                    'created_at',
                    'first_seen_at',
                    'last_seen_at',
                    'opened_at',
                    'status',
                  ]),
                ),
                v.length(2),
              ),
            ]),
            v.description('Sort key(s)'),
          ),
        ),
        dir: v.optional(
          v.pipe(
            v.union([
              v.picklist(['asc', 'desc']),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.picklist(['asc', 'desc'])),
                v.length(2),
              ),
            ]),
            v.description('Sort direction(s)'),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 255 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(255),
            ),
            v.description('Result set size'),
          ),
        ),
        next: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The ID to provide in the query to get the next set of results'),
          ),
        ),
        prev: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The ID to provide in the query to get the previous set of results'),
          ),
        ),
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
    .input(v.object({ id: v.pipe(v.string(), v.description('Issue ID')) }))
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
      v.object({
        id: v.pipe(v.string(), v.description('Issue ID')),
        status: v.pipe(
          v.picklist(['OPENED', 'IGNORED', 'ACKNOWLEDGED', 'RESOLVED']),
          v.description('New status'),
        ),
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
    .input(v.object({ id: v.pipe(v.string(), v.description('Issue ID')) }))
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
      v.object({
        id: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Request ID')),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Request ID')),
                ),
              ),
            ]),
            v.description('Filter by requests IDs'),
          ),
        ),
        status: v.optional(
          v.pipe(v.picklist(['accepted', 'rejected']), v.description('Filter by status')),
        ),
        rejection_cause: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  RequestRejectionCauseSchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(RequestRejectionCauseSchema),
                  ),
                ]),
              ),
            ),
            v.description('Filter by rejection cause'),
          ),
        ),
        source_id: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Source ID')),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Source ID')),
                ),
              ),
            ]),
            v.description('Filter by source IDs'),
          ),
        ),
        verified: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Filter by verification status'),
          ),
        ),
        search_term: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(3)),
            v.description(
              'URL Encoded string of the value to match partially to the body, headers, parsed_query or path',
            ),
          ),
        ),
        headers: v.optional(
          v.pipe(
            v.union([v.string(), v.partial(v.strictObject({}))]),
            v.description('URL Encoded string of the JSON to match to the data headers'),
          ),
        ),
        body: v.optional(
          v.pipe(
            v.union([v.string(), v.partial(v.strictObject({}))]),
            v.description('URL Encoded string of the JSON to match to the data body'),
          ),
        ),
        parsed_query: v.optional(
          v.pipe(
            v.union([v.string(), v.partial(v.strictObject({}))]),
            v.description(
              'URL Encoded string of the JSON to match to the parsed query (JSON representation of the query)',
            ),
          ),
        ),
        path: v.optional(
          v.pipe(
            v.string(),
            v.description('URL Encoded string of the value to match partially to the path'),
          ),
        ),
        ignored_count: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              OperatorsSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 0 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(0),
                  ),
                ),
              ),
            ]),
            v.description('Filter by count of ignored events'),
          ),
        ),
        events_count: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              OperatorsSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 0 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(0),
                  ),
                ),
              ),
            ]),
            v.description('Filter by count of events'),
          ),
        ),
        ingested_at: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              OperatorsSchema,
            ]),
            v.description('Filter by event ingested date'),
          ),
        ),
        bulk_retry_id: v.optional(
          v.union([
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.maxCodePoints(255))),
            ),
          ]),
        ),
        include: v.optional(v.literal('data')),
        order_by: v.optional(
          v.pipe(v.picklist(['ingested_at', 'created_at']), v.description('Sort key')),
        ),
        dir: v.optional(v.pipe(v.picklist(['asc', 'desc']), v.description('Sort direction'))),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 255 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(255),
            ),
            v.description('Result set size'),
          ),
        ),
        next: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The ID to provide in the query to get the next set of results'),
          ),
        ),
        prev: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The ID to provide in the query to get the previous set of results'),
          ),
        ),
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
    .input(v.object({ id: v.pipe(v.string(), v.description('Request ID')) }))
    .output(RequestSchema),
  getRequestsIdRawBody: oc
    .route({
      method: 'GET',
      path: '/requests/{id}/raw_body',
      tags: ['Requests'],
      summary: 'Get a request raw body data',
      successDescription: 'A request raw body data',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('Request ID')) }))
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
      v.object({
        id: v.pipe(v.string(), v.description('Request ID')),
        webhook_ids: v.pipe(
          v.array(v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Webhook ID'))),
          v.description(
            'Subset of webhook_ids to re-run the event logic on. Useful to retry only specific ignored_events',
          ),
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
      v.object({
        id: v.pipe(v.string(), v.description('Request ID')),
        status: v.optional(
          v.pipe(
            v.union([
              EventStatusSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(EventStatusSchema),
              ),
            ]),
            v.description('Lifecyle status of the event'),
          ),
        ),
        webhook_id: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Webhook ID')),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Webhook ID')),
                ),
              ),
            ]),
            v.description('Filter by webhook connection IDs'),
          ),
        ),
        destination_id: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Destination ID')),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Destination ID')),
                ),
              ),
            ]),
            v.description('Filter by destination IDs'),
          ),
        ),
        source_id: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Source ID')),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Source ID')),
                ),
              ),
            ]),
            v.description('Filter by source IDs'),
          ),
        ),
        attempts: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              OperatorsSchema,
            ]),
            v.description('Filter by number of attempts'),
          ),
        ),
        response_status: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 200, maximum: 600 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(200),
                    v.maxValue(600),
                  ),
                  OperatorsSchema,
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: 200, maximum: 600 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(200),
                        v.maxValue(600),
                      ),
                    ),
                  ),
                ]),
              ),
            ),
            v.description('Filter by HTTP response status code'),
          ),
        ),
        successful_at: v.optional(
          v.pipe(
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                OperatorsSchema,
              ]),
            ),
            v.description('Filter by `successful_at` date using a date operator'),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              OperatorsSchema,
            ]),
            v.description('Filter by `created_at` date using a date operator'),
          ),
        ),
        error_code: v.optional(
          v.pipe(
            v.union([
              AttemptErrorCodesSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(AttemptErrorCodesSchema),
              ),
            ]),
            v.description('Filter by error code code'),
          ),
        ),
        cli_id: v.optional(
          v.pipe(
            v.nullable(
              v.union([
                v.string(),
                v.partial(
                  v.strictObject({
                    any: v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    all: v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                  }),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
            ),
            v.description('Filter by CLI IDs. `?[any]=true` operator for any CLI.'),
          ),
        ),
        last_attempt_at: v.optional(
          v.pipe(
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                OperatorsSchema,
              ]),
            ),
            v.description('Filter by `last_attempt_at` date using a date operator'),
          ),
        ),
        search_term: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(3)),
            v.description(
              'URL Encoded string of the value to match partially to the body, headers, parsed_query or path',
            ),
          ),
        ),
        headers: v.optional(
          v.pipe(
            v.union([v.string(), v.partial(v.strictObject({}))]),
            v.description('URL Encoded string of the JSON to match to the data headers'),
          ),
        ),
        body: v.optional(
          v.pipe(
            v.union([v.string(), v.partial(v.strictObject({}))]),
            v.description('URL Encoded string of the JSON to match to the data body'),
          ),
        ),
        parsed_query: v.optional(
          v.pipe(
            v.union([v.string(), v.partial(v.strictObject({}))]),
            v.description(
              'URL Encoded string of the JSON to match to the parsed query (JSON representation of the query)',
            ),
          ),
        ),
        path: v.optional(
          v.pipe(
            v.string(),
            v.description('URL Encoded string of the value to match partially to the path'),
          ),
        ),
        cli_user_id: v.optional(
          v.nullable(
            v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
          ),
        ),
        issue_id: v.optional(
          v.union([
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.maxCodePoints(255))),
            ),
          ]),
        ),
        event_data_id: v.optional(
          v.union([
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.maxCodePoints(255))),
            ),
          ]),
        ),
        bulk_retry_id: v.optional(
          v.union([
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.maxCodePoints(255))),
            ),
          ]),
        ),
        include: v.optional(
          v.pipe(v.literal('data'), v.description('Include the data object in the event model')),
        ),
        order_by: v.optional(
          v.pipe(v.picklist(['last_attempt_at', 'created_at']), v.description('Sort key')),
        ),
        dir: v.optional(v.pipe(v.picklist(['asc', 'desc']), v.description('Sort direction'))),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 255 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(255),
            ),
            v.description('Result set size'),
          ),
        ),
        next: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The ID to provide in the query to get the next set of results'),
          ),
        ),
        prev: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The ID to provide in the query to get the previous set of results'),
          ),
        ),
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
      v.object({
        id: v.pipe(v.string(), v.description('Request ID')),
        order_by: v.optional(
          v.pipe(
            v.union([
              v.literal('created_at'),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.literal('created_at')),
                v.length(2),
              ),
            ]),
            v.description('Sort key(s)'),
          ),
        ),
        dir: v.optional(
          v.pipe(
            v.union([
              v.picklist(['asc', 'desc']),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.picklist(['asc', 'desc'])),
                v.length(2),
              ),
            ]),
            v.description('Sort direction(s)'),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 255 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(255),
            ),
            v.description('Result set size'),
          ),
        ),
        next: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The ID to provide in the query to get the next set of results'),
          ),
        ),
        prev: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The ID to provide in the query to get the previous set of results'),
          ),
        ),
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
      v.object({
        cancelled_at: v.optional(
          v.pipe(
            v.union([
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              OperatorsSchema,
            ]),
            v.description('Filter by date the bulk retry was cancelled'),
          ),
        ),
        completed_at: v.optional(
          v.pipe(
            v.union([
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              OperatorsSchema,
            ]),
            v.description('Filter by date the bulk retry completed'),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.union([
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              OperatorsSchema,
            ]),
            v.description('Filter by date the bulk retry was created'),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Bulk retry ID')),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Bulk retry ID')),
                ),
              ),
            ]),
            v.description('Filter by bulk retry IDs'),
          ),
        ),
        in_progress: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Indicates if the bulk retry is currently in progress'),
          ),
        ),
        query: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                id: v.pipe(
                  v.union([
                    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Request ID')),
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(255)),
                          v.description('Request ID'),
                        ),
                      ),
                    ),
                  ]),
                  v.description('Filter by requests IDs'),
                ),
                status: v.pipe(
                  v.picklist(['accepted', 'rejected']),
                  v.description('Filter by status'),
                ),
                rejection_cause: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.nullable(
                      v.union([
                        RequestRejectionCauseSchema,
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(RequestRejectionCauseSchema),
                        ),
                      ]),
                    ),
                  ),
                  v.description('Filter by rejection cause'),
                ),
                source_id: v.pipe(
                  v.union([
                    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Source ID')),
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(255)),
                          v.description('Source ID'),
                        ),
                      ),
                    ),
                  ]),
                  v.description('Filter by source IDs'),
                ),
                verified: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Filter by verification status'),
                ),
                search_term: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(3)),
                  v.description(
                    'URL Encoded string of the value to match partially to the body, headers, parsed_query or path',
                  ),
                ),
                headers: v.pipe(
                  v.union([v.string(), v.partial(v.strictObject({}))]),
                  v.description('URL Encoded string of the JSON to match to the data headers'),
                ),
                body: v.pipe(
                  v.union([v.string(), v.partial(v.strictObject({}))]),
                  v.description('URL Encoded string of the JSON to match to the data body'),
                ),
                parsed_query: v.pipe(
                  v.union([v.string(), v.partial(v.strictObject({}))]),
                  v.description(
                    'URL Encoded string of the JSON to match to the parsed query (JSON representation of the query)',
                  ),
                ),
                path: v.pipe(
                  v.string(),
                  v.description('URL Encoded string of the value to match partially to the path'),
                ),
                ignored_count: v.pipe(
                  v.union([
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 0 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(0),
                    ),
                    OperatorsSchema,
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer', minimum: 0 }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(0),
                        ),
                      ),
                    ),
                  ]),
                  v.description('Filter by count of ignored events'),
                ),
                events_count: v.pipe(
                  v.union([
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 0 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(0),
                    ),
                    OperatorsSchema,
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer', minimum: 0 }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(0),
                        ),
                      ),
                    ),
                  ]),
                  v.description('Filter by count of events'),
                ),
                ingested_at: v.pipe(
                  v.union([
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    OperatorsSchema,
                  ]),
                  v.description('Filter by event ingested date'),
                ),
                bulk_retry_id: v.union([
                  v.pipe(v.string(), v.maxCodePoints(255)),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.maxCodePoints(255))),
                  ),
                ]),
                include: v.literal('data'),
                order_by: v.pipe(
                  v.picklist(['ingested_at', 'created_at']),
                  v.description('Sort key'),
                ),
                dir: v.pipe(v.picklist(['asc', 'desc']), v.description('Sort direction')),
                limit: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 0, maximum: 255 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(0),
                    v.maxValue(255),
                  ),
                  v.description('Result set size'),
                ),
                next: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(255)),
                  v.description('The ID to provide in the query to get the next set of results'),
                ),
                prev: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(255)),
                  v.description(
                    'The ID to provide in the query to get the previous set of results',
                  ),
                ),
              }),
            ),
            v.description(
              'Filter properties for the events to be included in the bulk retry, use query parameters of [Requests](#requests)',
            ),
          ),
        ),
        query_partial_match: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Allow partial filter match on query property'),
          ),
        ),
        order_by: v.optional(
          v.pipe(
            v.union([
              v.literal('created_at'),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.literal('created_at')),
                v.length(2),
              ),
            ]),
            v.description('Sort key(s)'),
          ),
        ),
        dir: v.optional(
          v.pipe(
            v.union([
              v.picklist(['asc', 'desc']),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.picklist(['asc', 'desc'])),
                v.length(2),
              ),
            ]),
            v.description('Sort direction(s)'),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 255 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(255),
            ),
            v.description('Result set size'),
          ),
        ),
        next: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The ID to provide in the query to get the next set of results'),
          ),
        ),
        prev: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The ID to provide in the query to get the previous set of results'),
          ),
        ),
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
      v.partial(
        v.strictObject({
          query: v.pipe(
            v.partial(
              v.strictObject({
                id: v.pipe(
                  v.union([
                    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Request ID')),
                    v.array(
                      v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Request ID')),
                    ),
                  ]),
                  v.description('Filter by requests IDs'),
                ),
                status: v.pipe(
                  v.picklist(['accepted', 'rejected']),
                  v.description('Filter by status'),
                ),
                rejection_cause: v.pipe(
                  v.nullable(
                    v.union([RequestRejectionCauseSchema, v.array(RequestRejectionCauseSchema)]),
                  ),
                  v.description('Filter by rejection cause'),
                ),
                source_id: v.pipe(
                  v.union([
                    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Source ID')),
                    v.array(
                      v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Source ID')),
                    ),
                  ]),
                  v.description('Filter by source IDs'),
                ),
                verified: v.pipe(v.boolean(), v.description('Filter by verification status')),
                search_term: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(3)),
                  v.description(
                    'URL Encoded string of the value to match partially to the body, headers, parsed_query or path',
                  ),
                ),
                headers: v.pipe(
                  v.union([v.string(), v.partial(v.strictObject({}))]),
                  v.description('URL Encoded string of the JSON to match to the data headers'),
                ),
                body: v.pipe(
                  v.union([v.string(), v.partial(v.strictObject({}))]),
                  v.description('URL Encoded string of the JSON to match to the data body'),
                ),
                parsed_query: v.pipe(
                  v.union([v.string(), v.partial(v.strictObject({}))]),
                  v.description(
                    'URL Encoded string of the JSON to match to the parsed query (JSON representation of the query)',
                  ),
                ),
                path: v.pipe(
                  v.string(),
                  v.description('URL Encoded string of the value to match partially to the path'),
                ),
                ignored_count: v.pipe(
                  v.union([
                    v.pipe(v.number(), v.integer(), v.minValue(0)),
                    OperatorsSchema,
                    v.array(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  ]),
                  v.description('Filter by count of ignored events'),
                ),
                events_count: v.pipe(
                  v.union([
                    v.pipe(v.number(), v.integer(), v.minValue(0)),
                    OperatorsSchema,
                    v.array(v.pipe(v.number(), v.integer(), v.minValue(0))),
                  ]),
                  v.description('Filter by count of events'),
                ),
                ingested_at: v.pipe(
                  v.union([
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    OperatorsSchema,
                  ]),
                  v.description('Filter by event ingested date'),
                ),
                bulk_retry_id: v.union([
                  v.pipe(v.string(), v.maxCodePoints(255)),
                  v.array(v.pipe(v.string(), v.maxCodePoints(255))),
                ]),
              }),
            ),
            v.description(
              'Filter properties for the events to be included in the bulk retry, use query parameters of [Requests](#requests)',
            ),
          ),
        }),
      ),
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
      v.object({
        query: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                id: v.pipe(
                  v.union([
                    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Request ID')),
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(255)),
                          v.description('Request ID'),
                        ),
                      ),
                    ),
                  ]),
                  v.description('Filter by requests IDs'),
                ),
                status: v.pipe(
                  v.picklist(['accepted', 'rejected']),
                  v.description('Filter by status'),
                ),
                rejection_cause: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.nullable(
                      v.union([
                        RequestRejectionCauseSchema,
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(RequestRejectionCauseSchema),
                        ),
                      ]),
                    ),
                  ),
                  v.description('Filter by rejection cause'),
                ),
                source_id: v.pipe(
                  v.union([
                    v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('Source ID')),
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.pipe(v.string(), v.maxCodePoints(255)),
                          v.description('Source ID'),
                        ),
                      ),
                    ),
                  ]),
                  v.description('Filter by source IDs'),
                ),
                verified: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Filter by verification status'),
                ),
                search_term: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(3)),
                  v.description(
                    'URL Encoded string of the value to match partially to the body, headers, parsed_query or path',
                  ),
                ),
                headers: v.pipe(
                  v.union([v.string(), v.partial(v.strictObject({}))]),
                  v.description('URL Encoded string of the JSON to match to the data headers'),
                ),
                body: v.pipe(
                  v.union([v.string(), v.partial(v.strictObject({}))]),
                  v.description('URL Encoded string of the JSON to match to the data body'),
                ),
                parsed_query: v.pipe(
                  v.union([v.string(), v.partial(v.strictObject({}))]),
                  v.description(
                    'URL Encoded string of the JSON to match to the parsed query (JSON representation of the query)',
                  ),
                ),
                path: v.pipe(
                  v.string(),
                  v.description('URL Encoded string of the value to match partially to the path'),
                ),
                ignored_count: v.pipe(
                  v.union([
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 0 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(0),
                    ),
                    OperatorsSchema,
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer', minimum: 0 }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(0),
                        ),
                      ),
                    ),
                  ]),
                  v.description('Filter by count of ignored events'),
                ),
                events_count: v.pipe(
                  v.union([
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 0 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(0),
                    ),
                    OperatorsSchema,
                    v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer', minimum: 0 }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(0),
                        ),
                      ),
                    ),
                  ]),
                  v.description('Filter by count of events'),
                ),
                ingested_at: v.pipe(
                  v.union([
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    OperatorsSchema,
                  ]),
                  v.description('Filter by event ingested date'),
                ),
                bulk_retry_id: v.union([
                  v.pipe(v.string(), v.maxCodePoints(255)),
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.maxCodePoints(255))),
                  ),
                ]),
              }),
            ),
            v.description(
              'Filter properties for the events to be included in the bulk retry, use query parameters of [Requests](#requests)',
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.strictObject({
          estimated_batch: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('Number of batches required to complete the bulk retry'),
          ),
          estimated_count: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('Number of estimated events to be retried'),
          ),
          progress: v.pipe(
            v.nullable(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
            ),
            v.description('Progression of the batch operations, values 0 - 1'),
          ),
        }),
      ),
    ),
  getBulkRequestsRetryId: oc
    .route({
      method: 'GET',
      path: '/bulk/requests/retry/{id}',
      tags: ['Bulk retry requests'],
      summary: 'Get a requests bulk retry',
      successDescription: 'A single requests bulk retry',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('Bulk retry ID')) }))
    .output(BatchOperationSchema),
  postBulkRequestsRetryIdCancel: oc
    .route({
      method: 'POST',
      path: '/bulk/requests/retry/{id}/cancel',
      tags: ['Bulk retry requests'],
      summary: 'Cancel a requests bulk retry',
      successDescription: 'A single requests bulk retry',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('Bulk retry ID')) }))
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
      v.object({
        id: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.string(), v.maxCodePoints(255)),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.maxCodePoints(255))),
              ),
            ]),
            v.description('Filter by source IDs'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155)),
              OperatorsSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155))),
              ),
            ]),
            v.description('The source name'),
          ),
        ),
        disabled: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Include disabled resources in the response'),
          ),
        ),
        disabled_at: v.optional(
          v.pipe(
            v.union([
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              OperatorsSchema,
            ]),
            v.description('Date the source was disabled'),
          ),
        ),
        order_by: v.optional(
          v.pipe(
            v.union([
              v.literal('created_at'),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.literal('created_at')),
                v.length(2),
              ),
            ]),
            v.description('Sort key(s)'),
          ),
        ),
        dir: v.optional(
          v.pipe(
            v.union([
              v.picklist(['asc', 'desc']),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.picklist(['asc', 'desc'])),
                v.length(2),
              ),
            ]),
            v.description('Sort direction(s)'),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 255 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(255),
            ),
            v.description('Result set size'),
          ),
        ),
        next: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The ID to provide in the query to get the next set of results'),
          ),
        ),
        prev: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The ID to provide in the query to get the previous set of results'),
          ),
        ),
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
      v.strictObject({
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155)),
          v.description('A unique name for the source'),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
            v.description('Description for the source'),
          ),
        ),
        allowed_http_methods: v.optional(SourceAllowedHTTPMethodSchema),
        custom_response: v.optional(SourceCustomResponseSchema),
        verification: v.optional(VerificationConfigSchema),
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
      v.strictObject({
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155)),
          v.description('A unique name for the source'),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
            v.description('Description for the source'),
          ),
        ),
        allowed_http_methods: v.optional(SourceAllowedHTTPMethodSchema),
        custom_response: v.optional(SourceCustomResponseSchema),
        verification: v.optional(VerificationConfigSchema),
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
      v.object({
        id: v.pipe(v.string(), v.description('Source ID')),
        include: v.optional(v.literal('verification.configs')),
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
      v.object({
        id: v.pipe(v.string(), v.description('Source ID')),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155)),
            v.description('A unique name for the source'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
            v.description('Description for the source'),
          ),
        ),
        allowed_http_methods: v.optional(SourceAllowedHTTPMethodSchema),
        custom_response: v.optional(SourceCustomResponseSchema),
        verification: v.optional(VerificationConfigSchema),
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
    .input(v.object({ id: v.string() }))
    .output(v.strictObject({ id: v.pipe(v.string(), v.description('ID of the source')) })),
  putSourcesIdDisable: oc
    .route({
      method: 'PUT',
      path: '/sources/{id}/disable',
      tags: ['Sources'],
      summary: 'Disable a source',
      successDescription: 'A single source',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('Source ID')) }))
    .output(SourceSchema),
  putSourcesIdArchive: oc
    .route({
      method: 'PUT',
      path: '/sources/{id}/archive',
      tags: ['Sources'],
      summary: 'Disable a source',
      successDescription: 'A single source',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('Source ID')) }))
    .output(SourceSchema),
  putSourcesIdEnable: oc
    .route({
      method: 'PUT',
      path: '/sources/{id}/enable',
      tags: ['Sources'],
      summary: 'Enable a source',
      successDescription: 'A single source',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('Source ID')) }))
    .output(SourceSchema),
  putSourcesIdUnarchive: oc
    .route({
      method: 'PUT',
      path: '/sources/{id}/unarchive',
      tags: ['Sources'],
      summary: 'Enable a source',
      successDescription: 'A single source',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('Source ID')) }))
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
      v.partial(
        v.strictObject({
          enabled: v.pipe(
            v.boolean(),
            v.description('Enable or disable webhook notifications on the project'),
          ),
          topics: v.pipe(
            v.array(TopicsValueSchema),
            v.description('List of topics to send notifications for'),
          ),
          source_id: v.pipe(
            v.string(),
            v.description('The Hookdeck Source to send the webhook to'),
          ),
        }),
      ),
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
    .input(v.object({ domain_id: v.string() }))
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
      v.object({
        id: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.string(), v.maxCodePoints(255)),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.maxCodePoints(255))),
              ),
            ]),
            v.description('Filter by transformation IDs'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.union([
              v.nullable(v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155))),
              OperatorsSchema,
            ]),
            v.description('Filter by transformation name'),
          ),
        ),
        order_by: v.optional(
          v.pipe(
            v.union([
              v.literal('created_at'),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.literal('created_at')),
                v.length(2),
              ),
            ]),
            v.description('Sort key(s)'),
          ),
        ),
        dir: v.optional(
          v.pipe(
            v.union([
              v.picklist(['asc', 'desc']),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.picklist(['asc', 'desc'])),
                v.length(2),
              ),
            ]),
            v.description('Sort direction(s)'),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 255 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(255),
            ),
            v.description('Result set size'),
          ),
        ),
        next: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The ID to provide in the query to get the next set of results'),
          ),
        ),
        prev: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The ID to provide in the query to get the previous set of results'),
          ),
        ),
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
      v.strictObject({
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155)),
          v.description('A unique, human-friendly name for the transformation'),
        ),
        code: v.pipe(v.string(), v.description('JavaScript code to be executed as string')),
        env: v.optional(
          v.pipe(
            v.pipe(
              v.partial(v.looseObject({})),
              v.check((input) =>
                Object.values(input).every((value) => v.safeParse(v.string(), value).success),
              ),
            ),
            v.description('Key-value environment variables to be passed to the transformation'),
          ),
        ),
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
      v.strictObject({
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155)),
          v.description('A unique, human-friendly name for the transformation'),
        ),
        code: v.pipe(v.string(), v.description('JavaScript code to be executed as string')),
        env: v.optional(
          v.pipe(
            v.pipe(
              v.partial(v.looseObject({})),
              v.check((input) =>
                Object.values(input).every((value) => v.safeParse(v.string(), value).success),
              ),
            ),
            v.description('Key-value environment variables to be passed to the transformation'),
          ),
        ),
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
    .input(v.object({ id: v.pipe(v.string(), v.description('Transformation ID')) }))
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
      v.object({
        id: v.pipe(v.string(), v.description('Transformation ID')),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155)),
            v.description('A unique, human-friendly name for the transformation'),
          ),
        ),
        code: v.optional(v.pipe(v.string(), v.description('JavaScript code to be executed'))),
        env: v.optional(
          v.pipe(
            v.pipe(
              v.partial(v.looseObject({})),
              v.check((input) =>
                Object.values(input).every((value) => v.safeParse(v.string(), value).success),
              ),
            ),
            v.description('Key-value environment variables to be passed to the transformation'),
          ),
        ),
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
    .input(v.object({ id: v.pipe(v.string(), v.description('Transformation ID')) }))
    .output(v.strictObject({ id: v.pipe(v.string(), v.description('ID of the Transformation')) })),
  putTransformationsRun: oc
    .route({
      method: 'PUT',
      path: '/transformations/run',
      tags: ['Transformations'],
      summary: 'Test a transformation code',
      successDescription: 'Transformation run output',
    })
    .input(
      v.partial(
        v.strictObject({
          env: v.pipe(
            v.pipe(
              v.partial(v.looseObject({})),
              v.check((input) =>
                Object.values(input).every((value) => v.safeParse(v.string(), value).success),
              ),
            ),
            v.description('Key-value environment variables to be passed to the transformation'),
          ),
          webhook_id: v.pipe(
            v.string(),
            v.description('ID of the connection to use for the execution `context`'),
          ),
          code: v.pipe(v.string(), v.description('JavaScript code to be executed')),
          transformation_id: v.pipe(v.string(), v.description('Transformation ID')),
          request: v.pipe(
            v.strictObject({
              headers: v.pipe(
                v.pipe(
                  v.partial(v.looseObject({})),
                  v.check((input) =>
                    Object.values(input).every((value) => v.safeParse(v.string(), value).success),
                  ),
                ),
                v.description('Headers of the request'),
              ),
              body: v.optional(
                v.pipe(
                  v.union([v.partial(v.strictObject({})), v.string()]),
                  v.description('Body of the request'),
                ),
              ),
              path: v.optional(
                v.pipe(v.nullable(v.string()), v.description('Path of the request')),
              ),
              query: v.optional(
                v.pipe(
                  v.nullable(v.string()),
                  v.description('String representation of the query params of the request'),
                ),
              ),
              parsed_query: v.optional(
                v.pipe(
                  v.partial(v.strictObject({})),
                  v.description('JSON representation of the query params'),
                ),
              ),
            }),
            v.description('Request input to use for the transformation execution'),
          ),
          event_id: v.string(),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.description('Transformation ID')),
        log_level: v.optional(
          v.pipe(
            v.union([
              v.nullable(v.picklist(['debug', 'info', 'warn', 'error', 'fatal'])),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.nullable(v.picklist(['debug', 'info', 'warn', 'error', 'fatal']))),
              ),
            ]),
            v.description('Log level of the execution'),
          ),
        ),
        webhook_id: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.string(), v.maxCodePoints(255)),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.maxCodePoints(255))),
              ),
            ]),
            v.description('ID of the connection the execution was run for'),
          ),
        ),
        issue_id: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.string(), v.maxCodePoints(255)),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.maxCodePoints(255))),
              ),
            ]),
            v.description('ID of the associated issue'),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.union([
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              OperatorsSchema,
            ]),
            v.description("ISO date of the transformation's execution"),
          ),
        ),
        order_by: v.optional(
          v.pipe(
            v.union([
              v.literal('created_at'),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.literal('created_at')),
                v.length(2),
              ),
            ]),
            v.description('Sort key(s)'),
          ),
        ),
        dir: v.optional(
          v.pipe(
            v.union([
              v.picklist(['asc', 'desc']),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.picklist(['asc', 'desc'])),
                v.length(2),
              ),
            ]),
            v.description('Sort direction(s)'),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 255 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(255),
            ),
            v.description('Result set size'),
          ),
        ),
        next: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The ID to provide in the query to get the next set of results'),
          ),
        ),
        prev: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The ID to provide in the query to get the previous set of results'),
          ),
        ),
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
      v.object({
        id: v.pipe(v.string(), v.description('Transformation ID')),
        execution_id: v.pipe(v.string(), v.description('Execution ID')),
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
      v.object({
        id: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.string(), v.maxCodePoints(255)),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.maxCodePoints(255))),
              ),
            ]),
            v.description('Filter by connection IDs'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.union([
              v.nullable(v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155))),
              OperatorsSchema,
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.nullable(v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155))),
                ),
              ),
            ]),
            v.description('Filter by connection name'),
          ),
        ),
        destination_id: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.string(), v.maxCodePoints(255)),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.maxCodePoints(255))),
              ),
            ]),
            v.description('Filter by associated destination IDs'),
          ),
        ),
        source_id: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.string(), v.maxCodePoints(255)),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.maxCodePoints(255))),
              ),
            ]),
            v.description('Filter by associated source IDs'),
          ),
        ),
        disabled: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Include disabled resources in the response'),
          ),
        ),
        disabled_at: v.optional(
          v.pipe(
            v.union([
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              OperatorsSchema,
            ]),
            v.description('Date the connection was disabled'),
          ),
        ),
        full_name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-z0-9-_>\s]+$/), v.maxCodePoints(155)),
            v.description(
              'Fuzzy match the concatenated source and connection name. The source name and connection name must be separated by " -> "',
            ),
          ),
        ),
        paused_at: v.optional(
          v.pipe(
            v.union([
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              OperatorsSchema,
            ]),
            v.description('Date the connection was paused'),
          ),
        ),
        order_by: v.optional(
          v.pipe(
            v.union([
              v.picklist([
                'created_at',
                'updated_at',
                'sources.updated_at',
                'sources.created_at',
                'destinations.updated_at',
                'destinations.created_at',
              ]),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.picklist([
                    'created_at',
                    'updated_at',
                    'sources.updated_at',
                    'sources.created_at',
                    'destinations.updated_at',
                    'destinations.created_at',
                  ]),
                ),
                v.length(2),
              ),
            ]),
            v.description('Sort key(s)'),
          ),
        ),
        dir: v.optional(
          v.pipe(
            v.union([
              v.picklist(['asc', 'desc']),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.picklist(['asc', 'desc'])),
                v.length(2),
              ),
            ]),
            v.description('Sort direction(s)'),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 255 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(255),
            ),
            v.description('Result set size'),
          ),
        ),
        next: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The ID to provide in the query to get the next set of results'),
          ),
        ),
        prev: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The ID to provide in the query to get the previous set of results'),
          ),
        ),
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
      v.partial(
        v.strictObject({
          name: v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155))),
            v.description('A unique name of the connection for the source'),
          ),
          description: v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
            v.description('Description for the connection'),
          ),
          destination_id: v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description('ID of a destination to bind to the connection'),
          ),
          source_id: v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description('ID of a source to bind to the connection'),
          ),
          destination: v.pipe(
            v.strictObject({
              name: v.pipe(
                v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155)),
                v.description('Name for the destination'),
              ),
              description: v.optional(
                v.pipe(
                  v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
                  v.description('Description for the destination'),
                ),
              ),
              url: v.optional(
                v.pipe(
                  v.nullable(v.pipe(v.string(), v.url())),
                  v.description('Endpoint of the destination'),
                ),
              ),
              cli_path: v.optional(
                v.pipe(v.nullable(v.string()), v.description('Path for the CLI destination')),
              ),
              rate_limit: v.optional(
                v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.description(
                    'Limit of events to receive per period. Refered as Delivery Rate limit in the dashboard and documentation.',
                  ),
                ),
              ),
              rate_limit_period: v.optional(
                v.pipe(
                  v.nullable(v.picklist(['second', 'minute', 'hour', 'concurrent'])),
                  v.description(
                    'Period to rate limit events by. Refered as Delivery Rate period in the dashboard and documentation.',
                  ),
                ),
              ),
              http_method: v.optional(DestinationHTTPMethodSchema),
              auth_method: v.optional(DestinationAuthMethodConfigSchema),
              path_forwarding_disabled: v.optional(v.boolean()),
            }),
            v.description('Destination input object'),
          ),
          source: v.pipe(
            v.strictObject({
              name: v.pipe(
                v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155)),
                v.description('A unique name for the source'),
              ),
              description: v.optional(
                v.pipe(
                  v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
                  v.description('Description for the source'),
                ),
              ),
              allowed_http_methods: v.optional(SourceAllowedHTTPMethodSchema),
              custom_response: v.optional(SourceCustomResponseSchema),
              verification: v.optional(VerificationConfigSchema),
            }),
            v.description('Source input object'),
          ),
          rules: v.array(RuleSchema),
        }),
      ),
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
      v.partial(
        v.strictObject({
          name: v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155))),
            v.description('A unique name of the connection for the source'),
          ),
          description: v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
            v.description('Description for the connection'),
          ),
          destination_id: v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description('ID of a destination to bind to the connection'),
          ),
          source_id: v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description('ID of a source to bind to the connection'),
          ),
          destination: v.pipe(
            v.strictObject({
              name: v.pipe(
                v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155)),
                v.description('Name for the destination'),
              ),
              description: v.optional(
                v.pipe(
                  v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
                  v.description('Description for the destination'),
                ),
              ),
              url: v.optional(
                v.pipe(
                  v.nullable(v.pipe(v.string(), v.url())),
                  v.description('Endpoint of the destination'),
                ),
              ),
              cli_path: v.optional(
                v.pipe(v.nullable(v.string()), v.description('Path for the CLI destination')),
              ),
              rate_limit: v.optional(
                v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.description(
                    'Limit of events to receive per period. Refered as Delivery Rate limit in the dashboard and documentation.',
                  ),
                ),
              ),
              rate_limit_period: v.optional(
                v.pipe(
                  v.nullable(v.picklist(['second', 'minute', 'hour', 'concurrent'])),
                  v.description(
                    'Period to rate limit events by. Refered as Delivery Rate period in the dashboard and documentation.',
                  ),
                ),
              ),
              http_method: v.optional(DestinationHTTPMethodSchema),
              auth_method: v.optional(DestinationAuthMethodConfigSchema),
              path_forwarding_disabled: v.optional(v.boolean()),
            }),
            v.description('Destination input object'),
          ),
          source: v.pipe(
            v.strictObject({
              name: v.pipe(
                v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155)),
                v.description('A unique name for the source'),
              ),
              description: v.optional(
                v.pipe(
                  v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
                  v.description('Description for the source'),
                ),
              ),
              allowed_http_methods: v.optional(SourceAllowedHTTPMethodSchema),
              custom_response: v.optional(SourceCustomResponseSchema),
              verification: v.optional(VerificationConfigSchema),
            }),
            v.description('Source input object'),
          ),
          rules: v.array(RuleSchema),
        }),
      ),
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
      v.object({
        destination_id: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.string(), v.maxCodePoints(255)),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.maxCodePoints(255))),
              ),
            ]),
            v.description('Filter by associated destination IDs'),
          ),
        ),
        source_id: v.optional(
          v.pipe(
            v.union([
              v.pipe(v.string(), v.maxCodePoints(255)),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.maxCodePoints(255))),
              ),
            ]),
            v.description('Filter by associated source IDs'),
          ),
        ),
        disabled: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Include disabled resources in the response'),
          ),
        ),
        disabled_at: v.optional(
          v.pipe(
            v.union([
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              OperatorsSchema,
            ]),
            v.description('Date the connection was disabled'),
          ),
        ),
        paused_at: v.optional(
          v.pipe(
            v.union([
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              OperatorsSchema,
            ]),
            v.description('Date the connection was paused'),
          ),
        ),
      }),
    )
    .output(
      v.strictObject({
        count: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Count of connections'),
        ),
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
    .input(v.object({ id: v.pipe(v.string(), v.description('Connection ID')) }))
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
      v.object({
        id: v.pipe(v.string(), v.description('Connection ID')),
        name: v.optional(
          v.nullable(v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155))),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
            v.description('Description for the connection'),
          ),
        ),
        rules: v.optional(v.array(RuleSchema)),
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
    .input(v.object({ id: v.string() }))
    .output(v.strictObject({ id: v.pipe(v.string(), v.description('ID of the connection')) })),
  putConnectionsIdDisable: oc
    .route({
      method: 'PUT',
      path: '/connections/{id}/disable',
      tags: ['Connections'],
      summary: 'Disable a connection',
      successDescription: 'A single connection',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('Connection ID')) }))
    .output(ConnectionSchema),
  putConnectionsIdArchive: oc
    .route({
      method: 'PUT',
      path: '/connections/{id}/archive',
      tags: ['Connections'],
      summary: 'Disable a connection',
      successDescription: 'A single connection',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('Connection ID')) }))
    .output(ConnectionSchema),
  putConnectionsIdEnable: oc
    .route({
      method: 'PUT',
      path: '/connections/{id}/enable',
      tags: ['Connections'],
      summary: 'Enable a connection',
      successDescription: 'A single connection',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('Connection ID')) }))
    .output(ConnectionSchema),
  putConnectionsIdUnarchive: oc
    .route({
      method: 'PUT',
      path: '/connections/{id}/unarchive',
      tags: ['Connections'],
      summary: 'Enable a connection',
      successDescription: 'A single connection',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('Connection ID')) }))
    .output(ConnectionSchema),
  putConnectionsIdPause: oc
    .route({
      method: 'PUT',
      path: '/connections/{id}/pause',
      tags: ['Connections'],
      summary: 'Pause a connection',
      successDescription: 'A single connection',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('Connection ID')) }))
    .output(ConnectionSchema),
  putConnectionsIdUnpause: oc
    .route({
      method: 'PUT',
      path: '/connections/{id}/unpause',
      tags: ['Connections'],
      summary: 'Unpause a connection',
      successDescription: 'A single connection',
    })
    .input(v.object({ id: v.pipe(v.string(), v.description('Connection ID')) }))
    .output(ConnectionSchema),
}
