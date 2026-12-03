import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AccountLineItemEntitySchema,
  ActionEntitySchema,
  ActionNotificationExportEntitySchema,
  ActionNotificationExportResultEntitySchema,
  ApiKeyEntitySchema,
  AppEntitySchema,
  As2IncomingMessageEntitySchema,
  As2OutgoingMessageEntitySchema,
  As2PartnerEntitySchema,
  As2StationEntitySchema,
  AutomationEntitySchema,
  AutomationRunEntitySchema,
  BandwidthSnapshotEntitySchema,
  BehaviorEntitySchema,
  BundleDownloadEntitySchema,
  BundleEntitySchema,
  BundleNotificationEntitySchema,
  BundleRecipientEntitySchema,
  BundleRegistrationEntitySchema,
  ClickwrapEntitySchema,
  DnsRecordEntitySchema,
  ExternalEventEntitySchema,
  FileActionEntitySchema,
  FileCommentEntitySchema,
  FileCommentReactionEntitySchema,
  FileEntitySchema,
  FileMigrationEntitySchema,
  FileUploadPartEntitySchema,
  FormFieldSetEntitySchema,
  GroupEntitySchema,
  GroupUserEntitySchema,
  HistoryExportEntitySchema,
  HistoryExportResultEntitySchema,
  InboxRecipientEntitySchema,
  InboxRegistrationEntitySchema,
  InboxUploadEntitySchema,
  IpAddressEntitySchema,
  LockEntitySchema,
  MessageCommentEntitySchema,
  MessageCommentReactionEntitySchema,
  MessageEntitySchema,
  MessageReactionEntitySchema,
  NotificationEntitySchema,
  PermissionEntitySchema,
  PostFormFieldSetsSchema,
  PriorityEntitySchema,
  ProjectEntitySchema,
  PublicIpAddressEntitySchema,
  PublicKeyEntitySchema,
  RemoteBandwidthSnapshotEntitySchema,
  RemoteServerConfigurationFileEntitySchema,
  RemoteServerEntitySchema,
  RequestEntitySchema,
  SessionEntitySchema,
  SettingsChangeEntitySchema,
  SftpHostKeyEntitySchema,
  SiteEntitySchema,
  SsoStrategyEntitySchema,
  StatusEntitySchema,
  StyleEntitySchema,
  UsageDailySnapshotEntitySchema,
  UsageSnapshotEntitySchema,
  UserCipherUseEntitySchema,
  UserEntitySchema,
  UserRequestEntitySchema,
  WebhookTestEntitySchema,
} from './components'

export const contract = {
  getActionNotificationExportResults: oc
    .route({
      method: 'GET',
      path: '/action_notification_export_results',
      tags: ['action_notification_export_results'],
      summary: 'List Action Notification Export Results',
      description: 'List Action Notification Export Results',
      successDescription: 'A list of ActionNotificationExportResults objects.',
    })
    .input(
      v.object({
        user_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        action_notification_export_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(v.array(ActionNotificationExportResultEntitySchema)),
  postActionNotificationExports: oc
    .route({
      method: 'POST',
      path: '/action_notification_exports',
      tags: ['action_notification_exports'],
      summary: 'Create Action Notification Export',
      description: 'Create Action Notification Export',
      successStatus: 201,
      successDescription: 'The ActionNotificationExports object.',
    })
    .output(ActionNotificationExportEntitySchema),
  getActionNotificationExportsId: oc
    .route({
      method: 'GET',
      path: '/action_notification_exports/{id}',
      tags: ['action_notification_exports'],
      summary: 'Show Action Notification Export',
      description: 'Show Action Notification Export',
      successDescription: 'The ActionNotificationExports object.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(ActionNotificationExportEntitySchema),
  postActionWebhookFailuresIdRetry: oc
    .route({
      method: 'POST',
      path: '/action_webhook_failures/{id}/retry',
      tags: ['action_webhook_failures'],
      summary: 'retry Action Webhook Failure',
      description: 'retry Action Webhook Failure',
      successStatus: 201,
      successDescription: 'The ActionWebhookFailures object.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
  getApiKey: oc
    .route({
      method: 'GET',
      path: '/api_key',
      tags: ['api_key'],
      summary:
        'Show information about current API key.  (Requires current API connection to be using an API key.)',
      description:
        'Show information about current API key.  (Requires current API connection to be using an API key.)',
      successDescription: 'The ApiKey object.',
    })
    .output(ApiKeyEntitySchema),
  deleteApiKey: oc.route({
    method: 'DELETE',
    path: '/api_key',
    tags: ['api_key'],
    summary: 'Delete current API key.  (Requires current API connection to be using an API key.)',
    description:
      'Delete current API key.  (Requires current API connection to be using an API key.)',
    successStatus: 204,
    successDescription: 'No body.',
  }),
  patchApiKey: oc
    .route({
      method: 'PATCH',
      path: '/api_key',
      tags: ['api_key'],
      summary: 'Update current API key.  (Requires current API connection to be using an API key.)',
      description:
        'Update current API key.  (Requires current API connection to be using an API key.)',
      successDescription: 'The ApiKey object.',
    })
    .output(ApiKeyEntitySchema),
  getApiKeys: oc
    .route({
      method: 'GET',
      path: '/api_keys',
      tags: ['api_keys'],
      summary: 'List Api Keys',
      description: 'List Api Keys',
      successDescription: 'A list of ApiKeys objects.',
    })
    .input(
      v.object({
        user_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        sort_by: v.optional(v.object({})),
        filter: v.optional(v.object({})),
        filter_gt: v.optional(v.object({})),
        filter_gteq: v.optional(v.object({})),
        filter_like: v.optional(v.object({})),
        filter_lt: v.optional(v.object({})),
        filter_lteq: v.optional(v.object({})),
      }),
    )
    .output(v.array(ApiKeyEntitySchema)),
  postApiKeys: oc
    .route({
      method: 'POST',
      path: '/api_keys',
      tags: ['api_keys'],
      summary: 'Create Api Key',
      description: 'Create Api Key',
      successStatus: 201,
      successDescription: 'The ApiKeys object.',
    })
    .output(ApiKeyEntitySchema),
  getApiKeysId: oc
    .route({
      method: 'GET',
      path: '/api_keys/{id}',
      tags: ['api_keys'],
      summary: 'Show Api Key',
      description: 'Show Api Key',
      successDescription: 'The ApiKeys object.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(ApiKeyEntitySchema),
  deleteApiKeysId: oc
    .route({
      method: 'DELETE',
      path: '/api_keys/{id}',
      tags: ['api_keys'],
      summary: 'Delete Api Key',
      description: 'Delete Api Key',
      successStatus: 204,
      successDescription: 'No body.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
  patchApiKeysId: oc
    .route({
      method: 'PATCH',
      path: '/api_keys/{id}',
      tags: ['api_keys'],
      summary: 'Update Api Key',
      description: 'Update Api Key',
      successDescription: 'The ApiKeys object.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(ApiKeyEntitySchema),
  getApps: oc
    .route({
      method: 'GET',
      path: '/apps',
      tags: ['apps'],
      summary: 'List Apps',
      description: 'List Apps',
      successDescription: 'A list of Apps objects.',
    })
    .input(
      v.object({
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        sort_by: v.optional(v.object({})),
        filter: v.optional(v.object({})),
        filter_gt: v.optional(v.object({})),
        filter_gteq: v.optional(v.object({})),
        filter_like: v.optional(v.object({})),
        filter_lt: v.optional(v.object({})),
        filter_lteq: v.optional(v.object({})),
      }),
    )
    .output(v.array(AppEntitySchema)),
  getAs2IncomingMessages: oc
    .route({
      method: 'GET',
      path: '/as2_incoming_messages',
      tags: ['as2_incoming_messages'],
      summary: 'List As2 Incoming Messages',
      description: 'List As2 Incoming Messages',
      successDescription: 'A list of As2IncomingMessages objects.',
    })
    .input(
      v.object({
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        sort_by: v.optional(v.object({})),
        filter: v.optional(v.object({})),
        filter_gt: v.optional(v.object({})),
        filter_gteq: v.optional(v.object({})),
        filter_like: v.optional(v.object({})),
        filter_lt: v.optional(v.object({})),
        filter_lteq: v.optional(v.object({})),
        as2_partner_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(v.array(As2IncomingMessageEntitySchema)),
  getAs2OutgoingMessages: oc
    .route({
      method: 'GET',
      path: '/as2_outgoing_messages',
      tags: ['as2_outgoing_messages'],
      summary: 'List As2 Outgoing Messages',
      description: 'List As2 Outgoing Messages',
      successDescription: 'A list of As2OutgoingMessages objects.',
    })
    .input(
      v.object({
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        sort_by: v.optional(v.object({})),
        filter: v.optional(v.object({})),
        filter_gt: v.optional(v.object({})),
        filter_gteq: v.optional(v.object({})),
        filter_like: v.optional(v.object({})),
        filter_lt: v.optional(v.object({})),
        filter_lteq: v.optional(v.object({})),
        as2_partner_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(v.array(As2OutgoingMessageEntitySchema)),
  getAs2Partners: oc
    .route({
      method: 'GET',
      path: '/as2_partners',
      tags: ['as2_partners'],
      summary: 'List As2 Partners',
      description: 'List As2 Partners',
      successDescription: 'A list of As2Partners objects.',
    })
    .input(
      v.object({
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(v.array(As2PartnerEntitySchema)),
  postAs2Partners: oc
    .route({
      method: 'POST',
      path: '/as2_partners',
      tags: ['as2_partners'],
      summary: 'Create As2 Partner',
      description: 'Create As2 Partner',
      successStatus: 201,
      successDescription: 'The As2Partners object.',
    })
    .output(As2PartnerEntitySchema),
  getAs2PartnersId: oc
    .route({
      method: 'GET',
      path: '/as2_partners/{id}',
      tags: ['as2_partners'],
      summary: 'Show As2 Partner',
      description: 'Show As2 Partner',
      successDescription: 'The As2Partners object.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(As2PartnerEntitySchema),
  deleteAs2PartnersId: oc
    .route({
      method: 'DELETE',
      path: '/as2_partners/{id}',
      tags: ['as2_partners'],
      summary: 'Delete As2 Partner',
      description: 'Delete As2 Partner',
      successStatus: 204,
      successDescription: 'No body.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
  patchAs2PartnersId: oc
    .route({
      method: 'PATCH',
      path: '/as2_partners/{id}',
      tags: ['as2_partners'],
      summary: 'Update As2 Partner',
      description: 'Update As2 Partner',
      successDescription: 'The As2Partners object.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(As2PartnerEntitySchema),
  getAs2Stations: oc
    .route({
      method: 'GET',
      path: '/as2_stations',
      tags: ['as2_stations'],
      summary: 'List As2 Stations',
      description: 'List As2 Stations',
      successDescription: 'A list of As2Stations objects.',
    })
    .input(
      v.object({
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(v.array(As2StationEntitySchema)),
  postAs2Stations: oc
    .route({
      method: 'POST',
      path: '/as2_stations',
      tags: ['as2_stations'],
      summary: 'Create As2 Station',
      description: 'Create As2 Station',
      successStatus: 201,
      successDescription: 'The As2Stations object.',
    })
    .output(As2StationEntitySchema),
  getAs2StationsId: oc
    .route({
      method: 'GET',
      path: '/as2_stations/{id}',
      tags: ['as2_stations'],
      summary: 'Show As2 Station',
      description: 'Show As2 Station',
      successDescription: 'The As2Stations object.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(As2StationEntitySchema),
  deleteAs2StationsId: oc
    .route({
      method: 'DELETE',
      path: '/as2_stations/{id}',
      tags: ['as2_stations'],
      summary: 'Delete As2 Station',
      description: 'Delete As2 Station',
      successStatus: 204,
      successDescription: 'No body.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
  patchAs2StationsId: oc
    .route({
      method: 'PATCH',
      path: '/as2_stations/{id}',
      tags: ['as2_stations'],
      summary: 'Update As2 Station',
      description: 'Update As2 Station',
      successDescription: 'The As2Stations object.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(As2StationEntitySchema),
  getAutomationRuns: oc
    .route({
      method: 'GET',
      path: '/automation_runs',
      tags: ['automation_runs'],
      summary: 'List Automation Runs',
      description: 'List Automation Runs',
      successDescription: 'A list of AutomationRuns objects.',
    })
    .input(
      v.object({
        user_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        sort_by: v.optional(v.object({})),
        filter: v.optional(v.object({})),
        filter_gt: v.optional(v.object({})),
        filter_gteq: v.optional(v.object({})),
        filter_like: v.optional(v.object({})),
        filter_lt: v.optional(v.object({})),
        filter_lteq: v.optional(v.object({})),
        automation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(v.array(AutomationRunEntitySchema)),
  getAutomationRunsId: oc
    .route({
      method: 'GET',
      path: '/automation_runs/{id}',
      tags: ['automation_runs'],
      summary: 'Show Automation Run',
      description: 'Show Automation Run',
      successDescription: 'The AutomationRuns object.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(AutomationRunEntitySchema),
  getAutomations: oc
    .route({
      method: 'GET',
      path: '/automations',
      tags: ['automations'],
      summary: 'List Automations',
      description: 'List Automations',
      successDescription: 'A list of Automations objects.',
    })
    .input(
      v.object({
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        sort_by: v.optional(v.object({})),
        filter: v.optional(v.object({})),
        filter_gt: v.optional(v.object({})),
        filter_gteq: v.optional(v.object({})),
        filter_like: v.optional(v.object({})),
        filter_lt: v.optional(v.object({})),
        filter_lteq: v.optional(v.object({})),
        with_deleted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        automation: v.optional(v.string()),
      }),
    )
    .output(v.array(AutomationEntitySchema)),
  postAutomations: oc
    .route({
      method: 'POST',
      path: '/automations',
      tags: ['automations'],
      summary: 'Create Automation',
      description: 'Create Automation',
      successStatus: 201,
      successDescription: 'The Automations object.',
    })
    .output(AutomationEntitySchema),
  getAutomationsId: oc
    .route({
      method: 'GET',
      path: '/automations/{id}',
      tags: ['automations'],
      summary: 'Show Automation',
      description: 'Show Automation',
      successDescription: 'The Automations object.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(AutomationEntitySchema),
  deleteAutomationsId: oc
    .route({
      method: 'DELETE',
      path: '/automations/{id}',
      tags: ['automations'],
      summary: 'Delete Automation',
      description: 'Delete Automation',
      successStatus: 204,
      successDescription: 'No body.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
  patchAutomationsId: oc
    .route({
      method: 'PATCH',
      path: '/automations/{id}',
      tags: ['automations'],
      summary: 'Update Automation',
      description: 'Update Automation',
      successDescription: 'The Automations object.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(AutomationEntitySchema),
  getBandwidthSnapshots: oc
    .route({
      method: 'GET',
      path: '/bandwidth_snapshots',
      tags: ['bandwidth_snapshots'],
      summary: 'List Bandwidth Snapshots',
      description: 'List Bandwidth Snapshots',
      successDescription: 'A list of BandwidthSnapshots objects.',
    })
    .input(
      v.object({
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        sort_by: v.optional(v.object({})),
        filter: v.optional(v.object({})),
        filter_gt: v.optional(v.object({})),
        filter_gteq: v.optional(v.object({})),
        filter_like: v.optional(v.object({})),
        filter_lt: v.optional(v.object({})),
        filter_lteq: v.optional(v.object({})),
      }),
    )
    .output(v.array(BandwidthSnapshotEntitySchema)),
  getBehaviors: oc
    .route({
      method: 'GET',
      path: '/behaviors',
      tags: ['behaviors'],
      summary: 'List Behaviors',
      description: 'List Behaviors',
      successDescription: 'A list of Behaviors objects.',
    })
    .input(
      v.object({
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        sort_by: v.optional(v.object({})),
        filter: v.optional(v.object({})),
        filter_gt: v.optional(v.object({})),
        filter_gteq: v.optional(v.object({})),
        filter_like: v.optional(v.object({})),
        filter_lt: v.optional(v.object({})),
        filter_lteq: v.optional(v.object({})),
        behavior: v.optional(v.string()),
      }),
    )
    .output(v.array(BehaviorEntitySchema)),
  postBehaviors: oc
    .route({
      method: 'POST',
      path: '/behaviors',
      tags: ['behaviors'],
      summary: 'Create Behavior',
      description: 'Create Behavior',
      successStatus: 201,
      successDescription: 'The Behaviors object.',
    })
    .output(BehaviorEntitySchema),
  getBehaviorsFoldersPath: oc
    .route({
      method: 'GET',
      path: '/behaviors/folders/{path}',
      tags: ['behaviors'],
      summary: 'List Behaviors by path',
      description: 'List Behaviors by path',
      successDescription: 'A list of Behaviors objects.',
    })
    .input(
      v.object({
        path: v.string(),
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        sort_by: v.optional(v.object({})),
        filter: v.optional(v.object({})),
        filter_gt: v.optional(v.object({})),
        filter_gteq: v.optional(v.object({})),
        filter_like: v.optional(v.object({})),
        filter_lt: v.optional(v.object({})),
        filter_lteq: v.optional(v.object({})),
        recursive: v.optional(v.string()),
        behavior: v.optional(v.string()),
      }),
    )
    .output(v.array(BehaviorEntitySchema)),
  postBehaviorsWebhookTest: oc
    .route({
      method: 'POST',
      path: '/behaviors/webhook/test',
      tags: ['behaviors'],
      summary: 'Test webhook.',
      description: 'Test webhook.',
      successDescription: 'The Behaviors object.',
    })
    .output(StatusEntitySchema),
  getBehaviorsId: oc
    .route({
      method: 'GET',
      path: '/behaviors/{id}',
      tags: ['behaviors'],
      summary: 'Show Behavior',
      description: 'Show Behavior',
      successDescription: 'The Behaviors object.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(BehaviorEntitySchema),
  deleteBehaviorsId: oc
    .route({
      method: 'DELETE',
      path: '/behaviors/{id}',
      tags: ['behaviors'],
      summary: 'Delete Behavior',
      description: 'Delete Behavior',
      successStatus: 204,
      successDescription: 'No body.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
  patchBehaviorsId: oc
    .route({
      method: 'PATCH',
      path: '/behaviors/{id}',
      tags: ['behaviors'],
      summary: 'Update Behavior',
      description: 'Update Behavior',
      successDescription: 'The Behaviors object.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(BehaviorEntitySchema),
  getBundleDownloads: oc
    .route({
      method: 'GET',
      path: '/bundle_downloads',
      tags: ['bundle_downloads'],
      summary: 'List Bundle Downloads',
      description: 'List Bundle Downloads',
      successDescription: 'A list of BundleDownloads objects.',
    })
    .input(
      v.object({
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        sort_by: v.optional(v.object({})),
        filter: v.optional(v.object({})),
        filter_gt: v.optional(v.object({})),
        filter_gteq: v.optional(v.object({})),
        filter_like: v.optional(v.object({})),
        filter_lt: v.optional(v.object({})),
        filter_lteq: v.optional(v.object({})),
        bundle_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        bundle_registration_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(v.array(BundleDownloadEntitySchema)),
  getBundleNotifications: oc
    .route({
      method: 'GET',
      path: '/bundle_notifications',
      tags: ['bundle_notifications'],
      summary: 'List Bundle Notifications',
      description: 'List Bundle Notifications',
      successDescription: 'A list of BundleNotifications objects.',
    })
    .input(
      v.object({
        user_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        bundle_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(v.array(BundleNotificationEntitySchema)),
  postBundleNotifications: oc
    .route({
      method: 'POST',
      path: '/bundle_notifications',
      tags: ['bundle_notifications'],
      summary: 'Create Bundle Notification',
      description: 'Create Bundle Notification',
      successStatus: 201,
      successDescription: 'The BundleNotifications object.',
    })
    .output(BundleNotificationEntitySchema),
  getBundleNotificationsId: oc
    .route({
      method: 'GET',
      path: '/bundle_notifications/{id}',
      tags: ['bundle_notifications'],
      summary: 'Show Bundle Notification',
      description: 'Show Bundle Notification',
      successDescription: 'The BundleNotifications object.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(BundleNotificationEntitySchema),
  deleteBundleNotificationsId: oc
    .route({
      method: 'DELETE',
      path: '/bundle_notifications/{id}',
      tags: ['bundle_notifications'],
      summary: 'Delete Bundle Notification',
      description: 'Delete Bundle Notification',
      successStatus: 204,
      successDescription: 'No body.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
  patchBundleNotificationsId: oc
    .route({
      method: 'PATCH',
      path: '/bundle_notifications/{id}',
      tags: ['bundle_notifications'],
      summary: 'Update Bundle Notification',
      description: 'Update Bundle Notification',
      successDescription: 'The BundleNotifications object.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(BundleNotificationEntitySchema),
  getBundleRecipients: oc
    .route({
      method: 'GET',
      path: '/bundle_recipients',
      tags: ['bundle_recipients'],
      summary: 'List Bundle Recipients',
      description: 'List Bundle Recipients',
      successDescription: 'A list of BundleRecipients objects.',
    })
    .input(
      v.object({
        user_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        sort_by: v.optional(v.object({})),
        filter: v.optional(v.object({})),
        filter_gt: v.optional(v.object({})),
        filter_gteq: v.optional(v.object({})),
        filter_like: v.optional(v.object({})),
        filter_lt: v.optional(v.object({})),
        filter_lteq: v.optional(v.object({})),
        bundle_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(v.array(BundleRecipientEntitySchema)),
  postBundleRecipients: oc
    .route({
      method: 'POST',
      path: '/bundle_recipients',
      tags: ['bundle_recipients'],
      summary: 'Create Bundle Recipient',
      description: 'Create Bundle Recipient',
      successStatus: 201,
      successDescription: 'The BundleRecipients object.',
    })
    .output(BundleRecipientEntitySchema),
  getBundleRegistrations: oc
    .route({
      method: 'GET',
      path: '/bundle_registrations',
      tags: ['bundle_registrations'],
      summary: 'List Bundle Registrations',
      description: 'List Bundle Registrations',
      successDescription: 'A list of BundleRegistrations objects.',
    })
    .input(
      v.object({
        user_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        bundle_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(v.array(BundleRegistrationEntitySchema)),
  getBundles: oc
    .route({
      method: 'GET',
      path: '/bundles',
      tags: ['bundles'],
      summary: 'List Bundles',
      description: 'List Bundles',
      successDescription: 'A list of Bundles objects.',
    })
    .input(
      v.object({
        user_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        sort_by: v.optional(v.object({})),
        filter: v.optional(v.object({})),
        filter_gt: v.optional(v.object({})),
        filter_gteq: v.optional(v.object({})),
        filter_like: v.optional(v.object({})),
        filter_lt: v.optional(v.object({})),
        filter_lteq: v.optional(v.object({})),
      }),
    )
    .output(v.array(BundleEntitySchema)),
  postBundles: oc
    .route({
      method: 'POST',
      path: '/bundles',
      tags: ['bundles'],
      summary: 'Create Bundle',
      description: 'Create Bundle',
      successStatus: 201,
      successDescription: 'The Bundles object.',
    })
    .output(BundleEntitySchema),
  getBundlesId: oc
    .route({
      method: 'GET',
      path: '/bundles/{id}',
      tags: ['bundles'],
      summary: 'Show Bundle',
      description: 'Show Bundle',
      successDescription: 'The Bundles object.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(BundleEntitySchema),
  deleteBundlesId: oc
    .route({
      method: 'DELETE',
      path: '/bundles/{id}',
      tags: ['bundles'],
      summary: 'Delete Bundle',
      description: 'Delete Bundle',
      successStatus: 204,
      successDescription: 'No body.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
  patchBundlesId: oc
    .route({
      method: 'PATCH',
      path: '/bundles/{id}',
      tags: ['bundles'],
      summary: 'Update Bundle',
      description: 'Update Bundle',
      successDescription: 'The Bundles object.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(BundleEntitySchema),
  postBundlesIdShare: oc
    .route({
      method: 'POST',
      path: '/bundles/{id}/share',
      tags: ['bundles'],
      summary: 'Send email(s) with a link to bundle',
      description: 'Send email(s) with a link to bundle',
      successStatus: 204,
      successDescription: 'No body.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
  getClickwraps: oc
    .route({
      method: 'GET',
      path: '/clickwraps',
      tags: ['clickwraps'],
      summary: 'List Clickwraps',
      description: 'List Clickwraps',
      successDescription: 'A list of Clickwraps objects.',
    })
    .input(
      v.object({
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(v.array(ClickwrapEntitySchema)),
  postClickwraps: oc
    .route({
      method: 'POST',
      path: '/clickwraps',
      tags: ['clickwraps'],
      summary: 'Create Clickwrap',
      description: 'Create Clickwrap',
      successStatus: 201,
      successDescription: 'The Clickwraps object.',
    })
    .output(ClickwrapEntitySchema),
  getClickwrapsId: oc
    .route({
      method: 'GET',
      path: '/clickwraps/{id}',
      tags: ['clickwraps'],
      summary: 'Show Clickwrap',
      description: 'Show Clickwrap',
      successDescription: 'The Clickwraps object.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(ClickwrapEntitySchema),
  deleteClickwrapsId: oc
    .route({
      method: 'DELETE',
      path: '/clickwraps/{id}',
      tags: ['clickwraps'],
      summary: 'Delete Clickwrap',
      description: 'Delete Clickwrap',
      successStatus: 204,
      successDescription: 'No body.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
  patchClickwrapsId: oc
    .route({
      method: 'PATCH',
      path: '/clickwraps/{id}',
      tags: ['clickwraps'],
      summary: 'Update Clickwrap',
      description: 'Update Clickwrap',
      successDescription: 'The Clickwraps object.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(ClickwrapEntitySchema),
  getDnsRecords: oc
    .route({
      method: 'GET',
      path: '/dns_records',
      tags: ['dns_records'],
      summary: 'Show site DNS configuration.',
      description: 'Show site DNS configuration.',
      successDescription: 'A list of DnsRecords objects.',
    })
    .input(
      v.object({
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(v.array(DnsRecordEntitySchema)),
  getExternalEvents: oc
    .route({
      method: 'GET',
      path: '/external_events',
      tags: ['external_events'],
      summary: 'List External Events',
      description: 'List External Events',
      successDescription: 'A list of ExternalEvents objects.',
    })
    .input(
      v.object({
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        sort_by: v.optional(v.object({})),
        filter: v.optional(v.object({})),
        filter_gt: v.optional(v.object({})),
        filter_gteq: v.optional(v.object({})),
        filter_like: v.optional(v.object({})),
        filter_lt: v.optional(v.object({})),
        filter_lteq: v.optional(v.object({})),
      }),
    )
    .output(v.array(ExternalEventEntitySchema)),
  postExternalEvents: oc
    .route({
      method: 'POST',
      path: '/external_events',
      tags: ['external_events'],
      summary: 'Create External Event',
      description: 'Create External Event',
      successStatus: 201,
      successDescription: 'The ExternalEvents object.',
    })
    .output(ExternalEventEntitySchema),
  getExternalEventsId: oc
    .route({
      method: 'GET',
      path: '/external_events/{id}',
      tags: ['external_events'],
      summary: 'Show External Event',
      description: 'Show External Event',
      successDescription: 'The ExternalEvents object.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(ExternalEventEntitySchema),
  postFileActionsBeginUploadPath: oc
    .route({
      method: 'POST',
      path: '/file_actions/begin_upload/{path}',
      tags: ['file_actions'],
      summary: 'Begin file upload',
      description: 'Begin file upload',
      successDescription: 'The FileActions object.',
    })
    .input(v.object({ path: v.string() }))
    .output(v.array(FileUploadPartEntitySchema)),
  postFileActionsCopyPath: oc
    .route({
      method: 'POST',
      path: '/file_actions/copy/{path}',
      tags: ['file_actions'],
      summary: 'Copy file/folder',
      description: 'Copy file/folder',
      successStatus: 201,
      successDescription: 'The FileActions object.',
    })
    .input(v.object({ path: v.string() }))
    .output(FileActionEntitySchema),
  getFileActionsMetadataPath: oc
    .route({
      method: 'GET',
      path: '/file_actions/metadata/{path}',
      tags: ['file_actions'],
      summary: 'Find file/folder by path',
      description: 'Find file/folder by path',
      successDescription: 'The FileActions object.',
    })
    .input(
      v.object({
        path: v.string(),
        preview_size: v.optional(v.string()),
        with_previews: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        with_priority_color: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(FileEntitySchema),
  postFileActionsMovePath: oc
    .route({
      method: 'POST',
      path: '/file_actions/move/{path}',
      tags: ['file_actions'],
      summary: 'Move file/folder',
      description: 'Move file/folder',
      successStatus: 201,
      successDescription: 'The FileActions object.',
    })
    .input(v.object({ path: v.string() }))
    .output(FileActionEntitySchema),
  postFileCommentReactions: oc
    .route({
      method: 'POST',
      path: '/file_comment_reactions',
      tags: ['file_comment_reactions'],
      summary: 'Create File Comment Reaction',
      description: 'Create File Comment Reaction',
      successStatus: 201,
      successDescription: 'The FileCommentReactions object.',
    })
    .output(FileCommentReactionEntitySchema),
  deleteFileCommentReactionsId: oc
    .route({
      method: 'DELETE',
      path: '/file_comment_reactions/{id}',
      tags: ['file_comment_reactions'],
      summary: 'Delete File Comment Reaction',
      description: 'Delete File Comment Reaction',
      successStatus: 204,
      successDescription: 'No body.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
  postFileComments: oc
    .route({
      method: 'POST',
      path: '/file_comments',
      tags: ['file_comments'],
      summary: 'Create File Comment',
      description: 'Create File Comment',
      successStatus: 201,
      successDescription: 'The FileComments object.',
    })
    .output(FileCommentEntitySchema),
  getFileCommentsFilesPath: oc
    .route({
      method: 'GET',
      path: '/file_comments/files/{path}',
      tags: ['file_comments'],
      summary: 'List File Comments by path',
      description: 'List File Comments by path',
      successDescription: 'A list of FileComments objects.',
    })
    .input(
      v.object({
        path: v.string(),
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(v.array(FileCommentEntitySchema)),
  deleteFileCommentsId: oc
    .route({
      method: 'DELETE',
      path: '/file_comments/{id}',
      tags: ['file_comments'],
      summary: 'Delete File Comment',
      description: 'Delete File Comment',
      successStatus: 204,
      successDescription: 'No body.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
  patchFileCommentsId: oc
    .route({
      method: 'PATCH',
      path: '/file_comments/{id}',
      tags: ['file_comments'],
      summary: 'Update File Comment',
      description: 'Update File Comment',
      successDescription: 'The FileComments object.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(FileCommentEntitySchema),
  getFileMigrationsId: oc
    .route({
      method: 'GET',
      path: '/file_migrations/{id}',
      tags: ['file_migrations'],
      summary: 'Show File Migration',
      description: 'Show File Migration',
      successDescription: 'The FileMigrations object.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(FileMigrationEntitySchema),
  getFilesPath: oc
    .route({
      method: 'GET',
      path: '/files/{path}',
      tags: ['files'],
      summary: 'Download file',
      description: 'Download file',
      successDescription: 'The Files object.',
    })
    .input(
      v.object({
        path: v.string(),
        action: v.optional(v.string()),
        preview_size: v.optional(v.string()),
        with_previews: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        with_priority_color: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(FileEntitySchema),
  postFilesPath: oc
    .route({
      method: 'POST',
      path: '/files/{path}',
      tags: ['files'],
      summary: 'Upload file',
      description: 'Upload file',
      successStatus: 201,
      successDescription: 'The Files object.',
    })
    .input(v.object({ path: v.string() }))
    .output(FileEntitySchema),
  deleteFilesPath: oc
    .route({
      method: 'DELETE',
      path: '/files/{path}',
      tags: ['files'],
      summary: 'Delete file/folder',
      description: 'Delete file/folder',
      successStatus: 204,
      successDescription: 'No body.',
    })
    .input(
      v.object({
        path: v.string(),
        recursive: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
  patchFilesPath: oc
    .route({
      method: 'PATCH',
      path: '/files/{path}',
      tags: ['files'],
      summary: 'Update file/folder metadata',
      description: 'Update file/folder metadata',
      successDescription: 'The Files object.',
    })
    .input(v.object({ path: v.string() }))
    .output(FileEntitySchema),
  getFoldersPath: oc
    .route({
      method: 'GET',
      path: '/folders/{path}',
      tags: ['folders'],
      summary: 'List Folders by path',
      description: 'List Folders by path',
      successDescription: 'A list of Folders objects.',
    })
    .input(
      v.object({
        path: v.string(),
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        filter: v.optional(v.string()),
        preview_size: v.optional(v.string()),
        search: v.optional(v.string()),
        search_all: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        with_previews: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        with_priority_color: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(FileEntitySchema)),
  postFoldersPath: oc
    .route({
      method: 'POST',
      path: '/folders/{path}',
      tags: ['folders'],
      summary: 'Create folder',
      description: 'Create folder',
      successStatus: 201,
      successDescription: 'The Folders object.',
    })
    .input(v.object({ path: v.string() }))
    .output(FileEntitySchema),
  getFormFieldSets: oc
    .route({
      method: 'GET',
      path: '/form_field_sets',
      tags: ['form_field_sets'],
      summary: 'List Form Field Sets',
      description: 'List Form Field Sets',
      successDescription: 'A list of FormFieldSets objects.',
    })
    .input(
      v.object({
        user_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(v.array(FormFieldSetEntitySchema)),
  postFormFieldSets: oc
    .route({
      method: 'POST',
      path: '/form_field_sets',
      tags: ['form_field_sets'],
      summary: 'Create Form Field Set',
      description: 'Create Form Field Set',
      successStatus: 201,
      successDescription: 'The FormFieldSets object.',
    })
    .input(PostFormFieldSetsSchema)
    .output(FormFieldSetEntitySchema),
  getFormFieldSetsId: oc
    .route({
      method: 'GET',
      path: '/form_field_sets/{id}',
      tags: ['form_field_sets'],
      summary: 'Show Form Field Set',
      description: 'Show Form Field Set',
      successDescription: 'The FormFieldSets object.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(FormFieldSetEntitySchema),
  deleteFormFieldSetsId: oc
    .route({
      method: 'DELETE',
      path: '/form_field_sets/{id}',
      tags: ['form_field_sets'],
      summary: 'Delete Form Field Set',
      description: 'Delete Form Field Set',
      successStatus: 204,
      successDescription: 'No body.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
  patchFormFieldSetsId: oc
    .route({
      method: 'PATCH',
      path: '/form_field_sets/{id}',
      tags: ['form_field_sets'],
      summary: 'Update Form Field Set',
      description: 'Update Form Field Set',
      successDescription: 'The FormFieldSets object.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        form_fields: v.optional(
          v.array(
            v.partial(
              v.object({
                default_option: v.pipe(
                  v.string(),
                  v.description('Default option to be preselected in the dropdown or radio.'),
                ),
                field_type: v.pipe(
                  v.string(),
                  v.description('Type of field: text, text_area, dropdown, or radio'),
                ),
                help_text: v.pipe(v.string(), v.description('Help text of field')),
                id: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description('Id of existing Form Field'),
                ),
                label: v.pipe(v.string(), v.description('Label of Field')),
                options_for_select: v.pipe(
                  v.string(),
                  v.description('List of options for dropdown or radio'),
                ),
                required: v.pipe(
                  v.boolean(),
                  v.description('Is this a required field? (default true)'),
                ),
              }),
            ),
          ),
        ),
        skip_company: v.optional(v.pipe(v.boolean(), v.description('Skip validating company'))),
        skip_email: v.optional(v.pipe(v.boolean(), v.description('Skip validating form email'))),
        skip_name: v.optional(v.pipe(v.boolean(), v.description('Skip validating form name'))),
        title: v.optional(v.pipe(v.string(), v.description('Title to be displayed'))),
      }),
    )
    .output(FormFieldSetEntitySchema),
  getGroupUsers: oc
    .route({
      method: 'GET',
      path: '/group_users',
      tags: ['group_users'],
      summary: 'List Group Users',
      description: 'List Group Users',
      successDescription: 'A list of GroupUsers objects.',
    })
    .input(
      v.object({
        user_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        group_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(v.array(GroupUserEntitySchema)),
  postGroupUsers: oc
    .route({
      method: 'POST',
      path: '/group_users',
      tags: ['group_users'],
      summary: 'Create Group User',
      description: 'Create Group User',
      successStatus: 201,
      successDescription: 'The GroupUsers object.',
    })
    .output(GroupUserEntitySchema),
  deleteGroupUsersId: oc
    .route({
      method: 'DELETE',
      path: '/group_users/{id}',
      tags: ['group_users'],
      summary: 'Delete Group User',
      description: 'Delete Group User',
      successStatus: 204,
      successDescription: 'No body.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        group_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
  patchGroupUsersId: oc
    .route({
      method: 'PATCH',
      path: '/group_users/{id}',
      tags: ['group_users'],
      summary: 'Update Group User',
      description: 'Update Group User',
      successDescription: 'The GroupUsers object.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(GroupUserEntitySchema),
  getGroups: oc
    .route({
      method: 'GET',
      path: '/groups',
      tags: ['groups'],
      summary: 'List Groups',
      description: 'List Groups',
      successDescription: 'A list of Groups objects.',
    })
    .input(
      v.object({
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        sort_by: v.optional(v.object({})),
        filter: v.optional(v.object({})),
        filter_gt: v.optional(v.object({})),
        filter_gteq: v.optional(v.object({})),
        filter_like: v.optional(v.object({})),
        filter_lt: v.optional(v.object({})),
        filter_lteq: v.optional(v.object({})),
        ids: v.optional(v.string()),
      }),
    )
    .output(v.array(GroupEntitySchema)),
  postGroups: oc
    .route({
      method: 'POST',
      path: '/groups',
      tags: ['groups'],
      summary: 'Create Group',
      description: 'Create Group',
      successStatus: 201,
      successDescription: 'The Groups object.',
    })
    .output(GroupEntitySchema),
  deleteGroupsGroupIdMembershipsUserId: oc
    .route({
      method: 'DELETE',
      path: '/groups/{group_id}/memberships/{user_id}',
      tags: ['groups'],
      summary: 'Delete Group User',
      description: 'Delete Group User',
      successStatus: 204,
      successDescription: 'No body.',
    })
    .input(
      v.object({
        group_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
  patchGroupsGroupIdMembershipsUserId: oc
    .route({
      method: 'PATCH',
      path: '/groups/{group_id}/memberships/{user_id}',
      tags: ['groups'],
      summary: 'Update Group User',
      description: 'Update Group User',
      successDescription: 'The GroupUsers object.',
    })
    .input(
      v.object({
        group_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(GroupUserEntitySchema),
  getGroupsGroupIdPermissions: oc
    .route({
      method: 'GET',
      path: '/groups/{group_id}/permissions',
      tags: ['groups'],
      summary: 'List Permissions',
      description: 'List Permissions',
      successDescription: 'A list of Permissions objects.',
    })
    .input(
      v.object({
        group_id: v.string(),
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        sort_by: v.optional(v.object({})),
        filter: v.optional(v.object({})),
        filter_gt: v.optional(v.object({})),
        filter_gteq: v.optional(v.object({})),
        filter_like: v.optional(v.object({})),
        filter_lt: v.optional(v.object({})),
        filter_lteq: v.optional(v.object({})),
        path: v.optional(v.string()),
        user_id: v.optional(v.string()),
        include_groups: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(PermissionEntitySchema)),
  getGroupsGroupIdUsers: oc
    .route({
      method: 'GET',
      path: '/groups/{group_id}/users',
      tags: ['groups'],
      summary: 'List Group Users',
      description: 'List Group Users',
      successDescription: 'A list of GroupUsers objects.',
    })
    .input(
      v.object({
        group_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        user_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(v.array(GroupUserEntitySchema)),
  postGroupsGroupIdUsers: oc
    .route({
      method: 'POST',
      path: '/groups/{group_id}/users',
      tags: ['groups'],
      summary: 'Create User',
      description: 'Create User',
      successStatus: 201,
      successDescription: 'The Users object.',
    })
    .input(
      v.object({
        group_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(UserEntitySchema),
  getGroupsId: oc
    .route({
      method: 'GET',
      path: '/groups/{id}',
      tags: ['groups'],
      summary: 'Show Group',
      description: 'Show Group',
      successDescription: 'The Groups object.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(GroupEntitySchema),
  deleteGroupsId: oc
    .route({
      method: 'DELETE',
      path: '/groups/{id}',
      tags: ['groups'],
      summary: 'Delete Group',
      description: 'Delete Group',
      successStatus: 204,
      successDescription: 'No body.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
  patchGroupsId: oc
    .route({
      method: 'PATCH',
      path: '/groups/{id}',
      tags: ['groups'],
      summary: 'Update Group',
      description: 'Update Group',
      successDescription: 'The Groups object.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(GroupEntitySchema),
  getHistory: oc
    .route({
      method: 'GET',
      path: '/history',
      tags: ['history'],
      summary: 'List site full action history.',
      description: 'List site full action history.',
      successDescription: 'A list of History objects.',
    })
    .input(
      v.object({
        start_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        display: v.optional(v.string()),
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        sort_by: v.optional(v.object({})),
        filter: v.optional(v.object({})),
        filter_gt: v.optional(v.object({})),
        filter_gteq: v.optional(v.object({})),
        filter_like: v.optional(v.object({})),
        filter_lt: v.optional(v.object({})),
        filter_lteq: v.optional(v.object({})),
      }),
    )
    .output(v.array(ActionEntitySchema)),
  getHistoryFilesPath: oc
    .route({
      method: 'GET',
      path: '/history/files/{path}',
      tags: ['history'],
      summary: 'List history for specific file.',
      description: 'List history for specific file.',
      successDescription: 'A list of History objects.',
    })
    .input(
      v.object({
        path: v.string(),
        start_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        display: v.optional(v.string()),
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        sort_by: v.optional(v.object({})),
      }),
    )
    .output(v.array(ActionEntitySchema)),
  getHistoryFoldersPath: oc
    .route({
      method: 'GET',
      path: '/history/folders/{path}',
      tags: ['history'],
      summary: 'List history for specific folder.',
      description: 'List history for specific folder.',
      successDescription: 'A list of History objects.',
    })
    .input(
      v.object({
        path: v.string(),
        start_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        display: v.optional(v.string()),
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        sort_by: v.optional(v.object({})),
      }),
    )
    .output(v.array(ActionEntitySchema)),
  getHistoryLogin: oc
    .route({
      method: 'GET',
      path: '/history/login',
      tags: ['history'],
      summary: 'List site login history.',
      description: 'List site login history.',
      successDescription: 'A list of History objects.',
    })
    .input(
      v.object({
        start_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        display: v.optional(v.string()),
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        sort_by: v.optional(v.object({})),
      }),
    )
    .output(v.array(ActionEntitySchema)),
  getHistoryUsersUserId: oc
    .route({
      method: 'GET',
      path: '/history/users/{user_id}',
      tags: ['history'],
      summary: 'List history for specific user.',
      description: 'List history for specific user.',
      successDescription: 'A list of History objects.',
    })
    .input(
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        start_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        display: v.optional(v.string()),
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        sort_by: v.optional(v.object({})),
      }),
    )
    .output(v.array(ActionEntitySchema)),
  getHistoryExportResults: oc
    .route({
      method: 'GET',
      path: '/history_export_results',
      tags: ['history_export_results'],
      summary: 'List History Export Results',
      description: 'List History Export Results',
      successDescription: 'A list of HistoryExportResults objects.',
    })
    .input(
      v.object({
        user_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        history_export_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(v.array(HistoryExportResultEntitySchema)),
  postHistoryExports: oc
    .route({
      method: 'POST',
      path: '/history_exports',
      tags: ['history_exports'],
      summary: 'Create History Export',
      description: 'Create History Export',
      successStatus: 201,
      successDescription: 'The HistoryExports object.',
    })
    .output(HistoryExportEntitySchema),
  getHistoryExportsId: oc
    .route({
      method: 'GET',
      path: '/history_exports/{id}',
      tags: ['history_exports'],
      summary: 'Show History Export',
      description: 'Show History Export',
      successDescription: 'The HistoryExports object.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(HistoryExportEntitySchema),
  getInboxRecipients: oc
    .route({
      method: 'GET',
      path: '/inbox_recipients',
      tags: ['inbox_recipients'],
      summary: 'List Inbox Recipients',
      description: 'List Inbox Recipients',
      successDescription: 'A list of InboxRecipients objects.',
    })
    .input(
      v.object({
        user_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        sort_by: v.optional(v.object({})),
        filter: v.optional(v.object({})),
        filter_gt: v.optional(v.object({})),
        filter_gteq: v.optional(v.object({})),
        filter_like: v.optional(v.object({})),
        filter_lt: v.optional(v.object({})),
        filter_lteq: v.optional(v.object({})),
        inbox_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(v.array(InboxRecipientEntitySchema)),
  postInboxRecipients: oc
    .route({
      method: 'POST',
      path: '/inbox_recipients',
      tags: ['inbox_recipients'],
      summary: 'Create Inbox Recipient',
      description: 'Create Inbox Recipient',
      successStatus: 201,
      successDescription: 'The InboxRecipients object.',
    })
    .output(InboxRecipientEntitySchema),
  getInboxRegistrations: oc
    .route({
      method: 'GET',
      path: '/inbox_registrations',
      tags: ['inbox_registrations'],
      summary: 'List Inbox Registrations',
      description: 'List Inbox Registrations',
      successDescription: 'A list of InboxRegistrations objects.',
    })
    .input(
      v.object({
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        folder_behavior_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(v.array(InboxRegistrationEntitySchema)),
  getInboxUploads: oc
    .route({
      method: 'GET',
      path: '/inbox_uploads',
      tags: ['inbox_uploads'],
      summary: 'List Inbox Uploads',
      description: 'List Inbox Uploads',
      successDescription: 'A list of InboxUploads objects.',
    })
    .input(
      v.object({
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        sort_by: v.optional(v.object({})),
        filter: v.optional(v.object({})),
        filter_gt: v.optional(v.object({})),
        filter_gteq: v.optional(v.object({})),
        filter_like: v.optional(v.object({})),
        filter_lt: v.optional(v.object({})),
        filter_lteq: v.optional(v.object({})),
        inbox_registration_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        inbox_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(v.array(InboxUploadEntitySchema)),
  getInvoices: oc
    .route({
      method: 'GET',
      path: '/invoices',
      tags: ['invoices'],
      summary: 'List Invoices',
      description: 'List Invoices',
      successDescription: 'A list of Invoices objects.',
    })
    .input(
      v.object({
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(v.array(AccountLineItemEntitySchema)),
  getInvoicesId: oc
    .route({
      method: 'GET',
      path: '/invoices/{id}',
      tags: ['invoices'],
      summary: 'Show Invoice',
      description: 'Show Invoice',
      successDescription: 'The Invoices object.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(AccountLineItemEntitySchema),
  getIpAddresses: oc
    .route({
      method: 'GET',
      path: '/ip_addresses',
      tags: ['ip_addresses'],
      summary: 'List IP Addresses associated with the current site',
      description: 'List IP Addresses associated with the current site',
      successDescription: 'A list of IpAddresses objects.',
    })
    .input(
      v.object({
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(v.array(IpAddressEntitySchema)),
  getIpAddressesExavaultReserved: oc
    .route({
      method: 'GET',
      path: '/ip_addresses/exavault-reserved',
      tags: ['ip_addresses'],
      summary: 'List all possible public ExaVault IP addresses',
      description: 'List all possible public ExaVault IP addresses',
      successDescription: 'A list of IpAddresses objects.',
    })
    .input(
      v.object({
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(v.array(PublicIpAddressEntitySchema)),
  getIpAddressesReserved: oc
    .route({
      method: 'GET',
      path: '/ip_addresses/reserved',
      tags: ['ip_addresses'],
      summary: 'List all possible public IP addresses',
      description: 'List all possible public IP addresses',
      successDescription: 'A list of IpAddresses objects.',
    })
    .input(
      v.object({
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(v.array(PublicIpAddressEntitySchema)),
  getLocksPath: oc
    .route({
      method: 'GET',
      path: '/locks/{path}',
      tags: ['locks'],
      summary: 'List Locks by path',
      description: 'List Locks by path',
      successDescription: 'A list of Locks objects.',
    })
    .input(
      v.object({
        path: v.string(),
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        include_children: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(LockEntitySchema)),
  postLocksPath: oc
    .route({
      method: 'POST',
      path: '/locks/{path}',
      tags: ['locks'],
      summary: 'Create Lock',
      description: 'Create Lock',
      successStatus: 201,
      successDescription: 'The Locks object.',
    })
    .input(v.object({ path: v.string() }))
    .output(LockEntitySchema),
  deleteLocksPath: oc
    .route({
      method: 'DELETE',
      path: '/locks/{path}',
      tags: ['locks'],
      summary: 'Delete Lock',
      description: 'Delete Lock',
      successStatus: 204,
      successDescription: 'No body.',
    })
    .input(v.object({ path: v.string(), token: v.string() })),
  getMessageCommentReactions: oc
    .route({
      method: 'GET',
      path: '/message_comment_reactions',
      tags: ['message_comment_reactions'],
      summary: 'List Message Comment Reactions',
      description: 'List Message Comment Reactions',
      successDescription: 'A list of MessageCommentReactions objects.',
    })
    .input(
      v.object({
        user_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        message_comment_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(v.array(MessageCommentReactionEntitySchema)),
  postMessageCommentReactions: oc
    .route({
      method: 'POST',
      path: '/message_comment_reactions',
      tags: ['message_comment_reactions'],
      summary: 'Create Message Comment Reaction',
      description: 'Create Message Comment Reaction',
      successStatus: 201,
      successDescription: 'The MessageCommentReactions object.',
    })
    .output(MessageCommentReactionEntitySchema),
  getMessageCommentReactionsId: oc
    .route({
      method: 'GET',
      path: '/message_comment_reactions/{id}',
      tags: ['message_comment_reactions'],
      summary: 'Show Message Comment Reaction',
      description: 'Show Message Comment Reaction',
      successDescription: 'The MessageCommentReactions object.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(MessageCommentReactionEntitySchema),
  deleteMessageCommentReactionsId: oc
    .route({
      method: 'DELETE',
      path: '/message_comment_reactions/{id}',
      tags: ['message_comment_reactions'],
      summary: 'Delete Message Comment Reaction',
      description: 'Delete Message Comment Reaction',
      successStatus: 204,
      successDescription: 'No body.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
  getMessageComments: oc
    .route({
      method: 'GET',
      path: '/message_comments',
      tags: ['message_comments'],
      summary: 'List Message Comments',
      description: 'List Message Comments',
      successDescription: 'A list of MessageComments objects.',
    })
    .input(
      v.object({
        user_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        message_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(v.array(MessageCommentEntitySchema)),
  postMessageComments: oc
    .route({
      method: 'POST',
      path: '/message_comments',
      tags: ['message_comments'],
      summary: 'Create Message Comment',
      description: 'Create Message Comment',
      successStatus: 201,
      successDescription: 'The MessageComments object.',
    })
    .output(MessageCommentEntitySchema),
  getMessageCommentsId: oc
    .route({
      method: 'GET',
      path: '/message_comments/{id}',
      tags: ['message_comments'],
      summary: 'Show Message Comment',
      description: 'Show Message Comment',
      successDescription: 'The MessageComments object.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(MessageCommentEntitySchema),
  deleteMessageCommentsId: oc
    .route({
      method: 'DELETE',
      path: '/message_comments/{id}',
      tags: ['message_comments'],
      summary: 'Delete Message Comment',
      description: 'Delete Message Comment',
      successStatus: 204,
      successDescription: 'No body.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
  patchMessageCommentsId: oc
    .route({
      method: 'PATCH',
      path: '/message_comments/{id}',
      tags: ['message_comments'],
      summary: 'Update Message Comment',
      description: 'Update Message Comment',
      successDescription: 'The MessageComments object.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(MessageCommentEntitySchema),
  getMessageReactions: oc
    .route({
      method: 'GET',
      path: '/message_reactions',
      tags: ['message_reactions'],
      summary: 'List Message Reactions',
      description: 'List Message Reactions',
      successDescription: 'A list of MessageReactions objects.',
    })
    .input(
      v.object({
        user_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        message_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(v.array(MessageReactionEntitySchema)),
  postMessageReactions: oc
    .route({
      method: 'POST',
      path: '/message_reactions',
      tags: ['message_reactions'],
      summary: 'Create Message Reaction',
      description: 'Create Message Reaction',
      successStatus: 201,
      successDescription: 'The MessageReactions object.',
    })
    .output(MessageReactionEntitySchema),
  getMessageReactionsId: oc
    .route({
      method: 'GET',
      path: '/message_reactions/{id}',
      tags: ['message_reactions'],
      summary: 'Show Message Reaction',
      description: 'Show Message Reaction',
      successDescription: 'The MessageReactions object.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(MessageReactionEntitySchema),
  deleteMessageReactionsId: oc
    .route({
      method: 'DELETE',
      path: '/message_reactions/{id}',
      tags: ['message_reactions'],
      summary: 'Delete Message Reaction',
      description: 'Delete Message Reaction',
      successStatus: 204,
      successDescription: 'No body.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
  getMessages: oc
    .route({
      method: 'GET',
      path: '/messages',
      tags: ['messages'],
      summary: 'List Messages',
      description: 'List Messages',
      successDescription: 'A list of Messages objects.',
    })
    .input(
      v.object({
        user_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        project_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(v.array(MessageEntitySchema)),
  postMessages: oc
    .route({
      method: 'POST',
      path: '/messages',
      tags: ['messages'],
      summary: 'Create Message',
      description: 'Create Message',
      successStatus: 201,
      successDescription: 'The Messages object.',
    })
    .output(MessageEntitySchema),
  getMessagesId: oc
    .route({
      method: 'GET',
      path: '/messages/{id}',
      tags: ['messages'],
      summary: 'Show Message',
      description: 'Show Message',
      successDescription: 'The Messages object.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(MessageEntitySchema),
  deleteMessagesId: oc
    .route({
      method: 'DELETE',
      path: '/messages/{id}',
      tags: ['messages'],
      summary: 'Delete Message',
      description: 'Delete Message',
      successStatus: 204,
      successDescription: 'No body.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
  patchMessagesId: oc
    .route({
      method: 'PATCH',
      path: '/messages/{id}',
      tags: ['messages'],
      summary: 'Update Message',
      description: 'Update Message',
      successDescription: 'The Messages object.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(MessageEntitySchema),
  getNotifications: oc
    .route({
      method: 'GET',
      path: '/notifications',
      tags: ['notifications'],
      summary: 'List Notifications',
      description: 'List Notifications',
      successDescription: 'A list of Notifications objects.',
    })
    .input(
      v.object({
        user_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        sort_by: v.optional(v.object({})),
        filter: v.optional(v.object({})),
        filter_gt: v.optional(v.object({})),
        filter_gteq: v.optional(v.object({})),
        filter_like: v.optional(v.object({})),
        filter_lt: v.optional(v.object({})),
        filter_lteq: v.optional(v.object({})),
        group_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        path: v.optional(v.string()),
        include_ancestors: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(NotificationEntitySchema)),
  postNotifications: oc
    .route({
      method: 'POST',
      path: '/notifications',
      tags: ['notifications'],
      summary: 'Create Notification',
      description: 'Create Notification',
      successStatus: 201,
      successDescription: 'The Notifications object.',
    })
    .output(NotificationEntitySchema),
  getNotificationsId: oc
    .route({
      method: 'GET',
      path: '/notifications/{id}',
      tags: ['notifications'],
      summary: 'Show Notification',
      description: 'Show Notification',
      successDescription: 'The Notifications object.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(NotificationEntitySchema),
  deleteNotificationsId: oc
    .route({
      method: 'DELETE',
      path: '/notifications/{id}',
      tags: ['notifications'],
      summary: 'Delete Notification',
      description: 'Delete Notification',
      successStatus: 204,
      successDescription: 'No body.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
  patchNotificationsId: oc
    .route({
      method: 'PATCH',
      path: '/notifications/{id}',
      tags: ['notifications'],
      summary: 'Update Notification',
      description: 'Update Notification',
      successDescription: 'The Notifications object.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(NotificationEntitySchema),
  getPayments: oc
    .route({
      method: 'GET',
      path: '/payments',
      tags: ['payments'],
      summary: 'List Payments',
      description: 'List Payments',
      successDescription: 'A list of Payments objects.',
    })
    .input(
      v.object({
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(v.array(AccountLineItemEntitySchema)),
  getPaymentsId: oc
    .route({
      method: 'GET',
      path: '/payments/{id}',
      tags: ['payments'],
      summary: 'Show Payment',
      description: 'Show Payment',
      successDescription: 'The Payments object.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(AccountLineItemEntitySchema),
  getPermissions: oc
    .route({
      method: 'GET',
      path: '/permissions',
      tags: ['permissions'],
      summary: 'List Permissions',
      description: 'List Permissions',
      successDescription: 'A list of Permissions objects.',
    })
    .input(
      v.object({
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        sort_by: v.optional(v.object({})),
        filter: v.optional(v.object({})),
        filter_gt: v.optional(v.object({})),
        filter_gteq: v.optional(v.object({})),
        filter_like: v.optional(v.object({})),
        filter_lt: v.optional(v.object({})),
        filter_lteq: v.optional(v.object({})),
        path: v.optional(v.string()),
        group_id: v.optional(v.string()),
        user_id: v.optional(v.string()),
        include_groups: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(PermissionEntitySchema)),
  postPermissions: oc
    .route({
      method: 'POST',
      path: '/permissions',
      tags: ['permissions'],
      summary: 'Create Permission',
      description: 'Create Permission',
      successStatus: 201,
      successDescription: 'The Permissions object.',
    })
    .output(PermissionEntitySchema),
  deletePermissionsId: oc
    .route({
      method: 'DELETE',
      path: '/permissions/{id}',
      tags: ['permissions'],
      summary: 'Delete Permission',
      description: 'Delete Permission',
      successStatus: 204,
      successDescription: 'No body.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
  getPriorities: oc
    .route({
      method: 'GET',
      path: '/priorities',
      tags: ['priorities'],
      summary: 'List Priorities',
      description: 'List Priorities',
      successDescription: 'A list of Priorities objects.',
    })
    .input(
      v.object({
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        path: v.string(),
      }),
    )
    .output(v.array(PriorityEntitySchema)),
  getProjects: oc
    .route({
      method: 'GET',
      path: '/projects',
      tags: ['projects'],
      summary: 'List Projects',
      description: 'List Projects',
      successDescription: 'A list of Projects objects.',
    })
    .input(
      v.object({
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(v.array(ProjectEntitySchema)),
  postProjects: oc
    .route({
      method: 'POST',
      path: '/projects',
      tags: ['projects'],
      summary: 'Create Project',
      description: 'Create Project',
      successStatus: 201,
      successDescription: 'The Projects object.',
    })
    .output(ProjectEntitySchema),
  getProjectsId: oc
    .route({
      method: 'GET',
      path: '/projects/{id}',
      tags: ['projects'],
      summary: 'Show Project',
      description: 'Show Project',
      successDescription: 'The Projects object.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(ProjectEntitySchema),
  deleteProjectsId: oc
    .route({
      method: 'DELETE',
      path: '/projects/{id}',
      tags: ['projects'],
      summary: 'Delete Project',
      description: 'Delete Project',
      successStatus: 204,
      successDescription: 'No body.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
  patchProjectsId: oc
    .route({
      method: 'PATCH',
      path: '/projects/{id}',
      tags: ['projects'],
      summary: 'Update Project',
      description: 'Update Project',
      successDescription: 'The Projects object.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(ProjectEntitySchema),
  getPublicKeys: oc
    .route({
      method: 'GET',
      path: '/public_keys',
      tags: ['public_keys'],
      summary: 'List Public Keys',
      description: 'List Public Keys',
      successDescription: 'A list of PublicKeys objects.',
    })
    .input(
      v.object({
        user_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(v.array(PublicKeyEntitySchema)),
  postPublicKeys: oc
    .route({
      method: 'POST',
      path: '/public_keys',
      tags: ['public_keys'],
      summary: 'Create Public Key',
      description: 'Create Public Key',
      successStatus: 201,
      successDescription: 'The PublicKeys object.',
    })
    .output(PublicKeyEntitySchema),
  getPublicKeysId: oc
    .route({
      method: 'GET',
      path: '/public_keys/{id}',
      tags: ['public_keys'],
      summary: 'Show Public Key',
      description: 'Show Public Key',
      successDescription: 'The PublicKeys object.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(PublicKeyEntitySchema),
  deletePublicKeysId: oc
    .route({
      method: 'DELETE',
      path: '/public_keys/{id}',
      tags: ['public_keys'],
      summary: 'Delete Public Key',
      description: 'Delete Public Key',
      successStatus: 204,
      successDescription: 'No body.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
  patchPublicKeysId: oc
    .route({
      method: 'PATCH',
      path: '/public_keys/{id}',
      tags: ['public_keys'],
      summary: 'Update Public Key',
      description: 'Update Public Key',
      successDescription: 'The PublicKeys object.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(PublicKeyEntitySchema),
  getRemoteBandwidthSnapshots: oc
    .route({
      method: 'GET',
      path: '/remote_bandwidth_snapshots',
      tags: ['remote_bandwidth_snapshots'],
      summary: 'List Remote Bandwidth Snapshots',
      description: 'List Remote Bandwidth Snapshots',
      successDescription: 'A list of RemoteBandwidthSnapshots objects.',
    })
    .input(
      v.object({
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        sort_by: v.optional(v.object({})),
        filter: v.optional(v.object({})),
        filter_gt: v.optional(v.object({})),
        filter_gteq: v.optional(v.object({})),
        filter_like: v.optional(v.object({})),
        filter_lt: v.optional(v.object({})),
        filter_lteq: v.optional(v.object({})),
      }),
    )
    .output(v.array(RemoteBandwidthSnapshotEntitySchema)),
  getRemoteServers: oc
    .route({
      method: 'GET',
      path: '/remote_servers',
      tags: ['remote_servers'],
      summary: 'List Remote Servers',
      description: 'List Remote Servers',
      successDescription: 'A list of RemoteServers objects.',
    })
    .input(
      v.object({
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(v.array(RemoteServerEntitySchema)),
  postRemoteServers: oc
    .route({
      method: 'POST',
      path: '/remote_servers',
      tags: ['remote_servers'],
      summary: 'Create Remote Server',
      description: 'Create Remote Server',
      successStatus: 201,
      successDescription: 'The RemoteServers object.',
    })
    .output(RemoteServerEntitySchema),
  getRemoteServersId: oc
    .route({
      method: 'GET',
      path: '/remote_servers/{id}',
      tags: ['remote_servers'],
      summary: 'Show Remote Server',
      description: 'Show Remote Server',
      successDescription: 'The RemoteServers object.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(RemoteServerEntitySchema),
  deleteRemoteServersId: oc
    .route({
      method: 'DELETE',
      path: '/remote_servers/{id}',
      tags: ['remote_servers'],
      summary: 'Delete Remote Server',
      description: 'Delete Remote Server',
      successStatus: 204,
      successDescription: 'No body.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
  patchRemoteServersId: oc
    .route({
      method: 'PATCH',
      path: '/remote_servers/{id}',
      tags: ['remote_servers'],
      summary: 'Update Remote Server',
      description: 'Update Remote Server',
      successDescription: 'The RemoteServers object.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(RemoteServerEntitySchema),
  getRemoteServersIdConfigurationFile: oc
    .route({
      method: 'GET',
      path: '/remote_servers/{id}/configuration_file',
      tags: ['remote_servers'],
      summary:
        'Download configuration file (required for some Remote Server integrations, such as the Files.com Agent)',
      description:
        'Download configuration file (required for some Remote Server integrations, such as the Files.com Agent)',
      successDescription: 'The RemoteServers object.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(RemoteServerConfigurationFileEntitySchema),
  postRemoteServersIdConfigurationFile: oc
    .route({
      method: 'POST',
      path: '/remote_servers/{id}/configuration_file',
      tags: ['remote_servers'],
      summary:
        'Post local changes, check in, and download configuration file (used by some Remote Server integrations, such as the Files.com Agent)',
      description:
        'Post local changes, check in, and download configuration file (used by some Remote Server integrations, such as the Files.com Agent)',
      successStatus: 201,
      successDescription: 'The RemoteServers object.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(RemoteServerConfigurationFileEntitySchema),
  getRequests: oc
    .route({
      method: 'GET',
      path: '/requests',
      tags: ['requests'],
      summary: 'List Requests',
      description: 'List Requests',
      successDescription: 'A list of Requests objects.',
    })
    .input(
      v.object({
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        sort_by: v.optional(v.object({})),
        mine: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        path: v.optional(v.string()),
      }),
    )
    .output(v.array(RequestEntitySchema)),
  postRequests: oc
    .route({
      method: 'POST',
      path: '/requests',
      tags: ['requests'],
      summary: 'Create Request',
      description: 'Create Request',
      successStatus: 201,
      successDescription: 'The Requests object.',
    })
    .output(RequestEntitySchema),
  getRequestsFoldersPath: oc
    .route({
      method: 'GET',
      path: '/requests/folders/{path}',
      tags: ['requests'],
      summary: 'List Requests',
      description: 'List Requests',
      successDescription: 'A list of Requests objects.',
    })
    .input(
      v.object({
        path: v.string(),
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        sort_by: v.optional(v.object({})),
        mine: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(RequestEntitySchema)),
  deleteRequestsId: oc
    .route({
      method: 'DELETE',
      path: '/requests/{id}',
      tags: ['requests'],
      summary: 'Delete Request',
      description: 'Delete Request',
      successStatus: 204,
      successDescription: 'No body.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
  postSessions: oc
    .route({
      method: 'POST',
      path: '/sessions',
      tags: ['sessions'],
      summary: 'Create user session (log in)',
      description: 'Create user session (log in)',
      successStatus: 201,
      successDescription: 'The Sessions object.',
    })
    .output(SessionEntitySchema),
  deleteSessions: oc.route({
    method: 'DELETE',
    path: '/sessions',
    tags: ['sessions'],
    summary: 'Delete user session (log out)',
    description: 'Delete user session (log out)',
    successStatus: 204,
    successDescription: 'No body.',
  }),
  getSettingsChanges: oc
    .route({
      method: 'GET',
      path: '/settings_changes',
      tags: ['settings_changes'],
      summary: 'List Settings Changes',
      description: 'List Settings Changes',
      successDescription: 'A list of SettingsChanges objects.',
    })
    .input(
      v.object({
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        sort_by: v.optional(v.object({})),
        filter: v.optional(v.object({})),
        filter_gt: v.optional(v.object({})),
        filter_gteq: v.optional(v.object({})),
        filter_like: v.optional(v.object({})),
        filter_lt: v.optional(v.object({})),
        filter_lteq: v.optional(v.object({})),
      }),
    )
    .output(v.array(SettingsChangeEntitySchema)),
  getSftpHostKeys: oc
    .route({
      method: 'GET',
      path: '/sftp_host_keys',
      tags: ['sftp_host_keys'],
      summary: 'List Sftp Host Keys',
      description: 'List Sftp Host Keys',
      successDescription: 'A list of SftpHostKeys objects.',
    })
    .input(
      v.object({
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(v.array(SftpHostKeyEntitySchema)),
  postSftpHostKeys: oc
    .route({
      method: 'POST',
      path: '/sftp_host_keys',
      tags: ['sftp_host_keys'],
      summary: 'Create Sftp Host Key',
      description: 'Create Sftp Host Key',
      successStatus: 201,
      successDescription: 'The SftpHostKeys object.',
    })
    .output(SftpHostKeyEntitySchema),
  getSftpHostKeysId: oc
    .route({
      method: 'GET',
      path: '/sftp_host_keys/{id}',
      tags: ['sftp_host_keys'],
      summary: 'Show Sftp Host Key',
      description: 'Show Sftp Host Key',
      successDescription: 'The SftpHostKeys object.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(SftpHostKeyEntitySchema),
  deleteSftpHostKeysId: oc
    .route({
      method: 'DELETE',
      path: '/sftp_host_keys/{id}',
      tags: ['sftp_host_keys'],
      summary: 'Delete Sftp Host Key',
      description: 'Delete Sftp Host Key',
      successStatus: 204,
      successDescription: 'No body.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
  patchSftpHostKeysId: oc
    .route({
      method: 'PATCH',
      path: '/sftp_host_keys/{id}',
      tags: ['sftp_host_keys'],
      summary: 'Update Sftp Host Key',
      description: 'Update Sftp Host Key',
      successDescription: 'The SftpHostKeys object.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(SftpHostKeyEntitySchema),
  getSite: oc
    .route({
      method: 'GET',
      path: '/site',
      tags: ['site'],
      summary: 'Show site settings',
      description: 'Show site settings',
      successDescription: 'The Site object.',
    })
    .output(SiteEntitySchema),
  patchSite: oc
    .route({
      method: 'PATCH',
      path: '/site',
      tags: ['site'],
      summary: 'Update site settings.',
      description: 'Update site settings.',
      successDescription: 'The Site object.',
    })
    .output(SiteEntitySchema),
  getSiteApiKeys: oc
    .route({
      method: 'GET',
      path: '/site/api_keys',
      tags: ['site'],
      summary: 'List Api Keys',
      description: 'List Api Keys',
      successDescription: 'A list of ApiKeys objects.',
    })
    .input(
      v.object({
        user_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        sort_by: v.optional(v.object({})),
        filter: v.optional(v.object({})),
        filter_gt: v.optional(v.object({})),
        filter_gteq: v.optional(v.object({})),
        filter_like: v.optional(v.object({})),
        filter_lt: v.optional(v.object({})),
        filter_lteq: v.optional(v.object({})),
      }),
    )
    .output(v.array(ApiKeyEntitySchema)),
  postSiteApiKeys: oc
    .route({
      method: 'POST',
      path: '/site/api_keys',
      tags: ['site'],
      summary: 'Create Api Key',
      description: 'Create Api Key',
      successStatus: 201,
      successDescription: 'The ApiKeys object.',
    })
    .output(ApiKeyEntitySchema),
  getSiteDnsRecords: oc
    .route({
      method: 'GET',
      path: '/site/dns_records',
      tags: ['site'],
      summary: 'Show site DNS configuration.',
      description: 'Show site DNS configuration.',
      successDescription: 'A list of DnsRecords objects.',
    })
    .input(
      v.object({
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(v.array(DnsRecordEntitySchema)),
  getSiteIpAddresses: oc
    .route({
      method: 'GET',
      path: '/site/ip_addresses',
      tags: ['site'],
      summary: 'List IP Addresses associated with the current site',
      description: 'List IP Addresses associated with the current site',
      successDescription: 'A list of IpAddresses objects.',
    })
    .input(
      v.object({
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(v.array(IpAddressEntitySchema)),
  postSiteTestWebhook: oc
    .route({
      method: 'POST',
      path: '/site/test-webhook',
      tags: ['site'],
      summary: 'Test webhook.',
      description: 'Test webhook.',
      successDescription: 'The Behaviors object.',
    })
    .output(StatusEntitySchema),
  getSiteUsage: oc
    .route({
      method: 'GET',
      path: '/site/usage',
      tags: ['site'],
      summary: 'Get the most recent usage snapshot (usage data for billing purposes) for a Site.',
      description:
        'Get the most recent usage snapshot (usage data for billing purposes) for a Site.',
      successDescription: 'The Site object.',
    })
    .output(UsageSnapshotEntitySchema),
  getSsoStrategies: oc
    .route({
      method: 'GET',
      path: '/sso_strategies',
      tags: ['sso_strategies'],
      summary: 'List Sso Strategies',
      description: 'List Sso Strategies',
      successDescription: 'A list of SsoStrategies objects.',
    })
    .input(
      v.object({
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(v.array(SsoStrategyEntitySchema)),
  getSsoStrategiesId: oc
    .route({
      method: 'GET',
      path: '/sso_strategies/{id}',
      tags: ['sso_strategies'],
      summary: 'Show Sso Strategy',
      description: 'Show Sso Strategy',
      successDescription: 'The SsoStrategies object.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(SsoStrategyEntitySchema),
  postSsoStrategiesIdSync: oc
    .route({
      method: 'POST',
      path: '/sso_strategies/{id}/sync',
      tags: ['sso_strategies'],
      summary: 'Synchronize provisioning data with the SSO remote server.',
      description: 'Synchronize provisioning data with the SSO remote server.',
      successStatus: 204,
      successDescription: 'No body.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
  getStylesPath: oc
    .route({
      method: 'GET',
      path: '/styles/{path}',
      tags: ['styles'],
      summary: 'Show Style',
      description: 'Show Style',
      successDescription: 'The Styles object.',
    })
    .input(v.object({ path: v.string() }))
    .output(StyleEntitySchema),
  deleteStylesPath: oc
    .route({
      method: 'DELETE',
      path: '/styles/{path}',
      tags: ['styles'],
      summary: 'Delete Style',
      description: 'Delete Style',
      successStatus: 204,
      successDescription: 'No body.',
    })
    .input(v.object({ path: v.string() })),
  patchStylesPath: oc
    .route({
      method: 'PATCH',
      path: '/styles/{path}',
      tags: ['styles'],
      summary: 'Update Style',
      description: 'Update Style',
      successDescription: 'The Styles object.',
    })
    .input(v.object({ path: v.string() }))
    .output(StyleEntitySchema),
  getUsageDailySnapshots: oc
    .route({
      method: 'GET',
      path: '/usage_daily_snapshots',
      tags: ['usage_daily_snapshots'],
      summary: 'List Usage Daily Snapshots',
      description: 'List Usage Daily Snapshots',
      successDescription: 'A list of UsageDailySnapshots objects.',
    })
    .input(
      v.object({
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        sort_by: v.optional(v.object({})),
        filter: v.optional(v.object({})),
        filter_gt: v.optional(v.object({})),
        filter_gteq: v.optional(v.object({})),
        filter_like: v.optional(v.object({})),
        filter_lt: v.optional(v.object({})),
        filter_lteq: v.optional(v.object({})),
      }),
    )
    .output(v.array(UsageDailySnapshotEntitySchema)),
  getUsageSnapshots: oc
    .route({
      method: 'GET',
      path: '/usage_snapshots',
      tags: ['usage_snapshots'],
      summary: 'List Usage Snapshots',
      description: 'List Usage Snapshots',
      successDescription: 'A list of UsageSnapshots objects.',
    })
    .input(
      v.object({
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(v.array(UsageSnapshotEntitySchema)),
  patchUser: oc
    .route({
      method: 'PATCH',
      path: '/user',
      tags: ['user'],
      summary: 'Update User',
      description: 'Update User',
      successDescription: 'The Users object.',
    })
    .output(UserEntitySchema),
  getUserApiKeys: oc
    .route({
      method: 'GET',
      path: '/user/api_keys',
      tags: ['user'],
      summary: 'List Api Keys',
      description: 'List Api Keys',
      successDescription: 'A list of ApiKeys objects.',
    })
    .input(
      v.object({
        user_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        sort_by: v.optional(v.object({})),
        filter: v.optional(v.object({})),
        filter_gt: v.optional(v.object({})),
        filter_gteq: v.optional(v.object({})),
        filter_like: v.optional(v.object({})),
        filter_lt: v.optional(v.object({})),
        filter_lteq: v.optional(v.object({})),
      }),
    )
    .output(v.array(ApiKeyEntitySchema)),
  postUserApiKeys: oc
    .route({
      method: 'POST',
      path: '/user/api_keys',
      tags: ['user'],
      summary: 'Create Api Key',
      description: 'Create Api Key',
      successStatus: 201,
      successDescription: 'The ApiKeys object.',
    })
    .output(ApiKeyEntitySchema),
  getUserGroups: oc
    .route({
      method: 'GET',
      path: '/user/groups',
      tags: ['user'],
      summary: 'List Group Users',
      description: 'List Group Users',
      successDescription: 'A list of GroupUsers objects.',
    })
    .input(
      v.object({
        user_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        group_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(v.array(GroupUserEntitySchema)),
  getUserPublicKeys: oc
    .route({
      method: 'GET',
      path: '/user/public_keys',
      tags: ['user'],
      summary: 'List Public Keys',
      description: 'List Public Keys',
      successDescription: 'A list of PublicKeys objects.',
    })
    .input(
      v.object({
        user_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(v.array(PublicKeyEntitySchema)),
  postUserPublicKeys: oc
    .route({
      method: 'POST',
      path: '/user/public_keys',
      tags: ['user'],
      summary: 'Create Public Key',
      description: 'Create Public Key',
      successStatus: 201,
      successDescription: 'The PublicKeys object.',
    })
    .output(PublicKeyEntitySchema),
  getUserCipherUses: oc
    .route({
      method: 'GET',
      path: '/user_cipher_uses',
      tags: ['user_cipher_uses'],
      summary: 'List User Cipher Uses',
      description: 'List User Cipher Uses',
      successDescription: 'A list of UserCipherUses objects.',
    })
    .input(
      v.object({
        user_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(v.array(UserCipherUseEntitySchema)),
  getUserRequests: oc
    .route({
      method: 'GET',
      path: '/user_requests',
      tags: ['user_requests'],
      summary: 'List User Requests',
      description: 'List User Requests',
      successDescription: 'A list of UserRequests objects.',
    })
    .input(
      v.object({
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(v.array(UserRequestEntitySchema)),
  postUserRequests: oc
    .route({
      method: 'POST',
      path: '/user_requests',
      tags: ['user_requests'],
      summary: 'Create User Request',
      description: 'Create User Request',
      successStatus: 201,
      successDescription: 'The UserRequests object.',
    })
    .output(UserRequestEntitySchema),
  getUserRequestsId: oc
    .route({
      method: 'GET',
      path: '/user_requests/{id}',
      tags: ['user_requests'],
      summary: 'Show User Request',
      description: 'Show User Request',
      successDescription: 'The UserRequests object.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(UserRequestEntitySchema),
  deleteUserRequestsId: oc
    .route({
      method: 'DELETE',
      path: '/user_requests/{id}',
      tags: ['user_requests'],
      summary: 'Delete User Request',
      description: 'Delete User Request',
      successStatus: 204,
      successDescription: 'No body.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
  getUsers: oc
    .route({
      method: 'GET',
      path: '/users',
      tags: ['users'],
      summary: 'List Users',
      description: 'List Users',
      successDescription: 'A list of Users objects.',
    })
    .input(
      v.object({
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        sort_by: v.optional(v.object({})),
        filter: v.optional(v.object({})),
        filter_gt: v.optional(v.object({})),
        filter_gteq: v.optional(v.object({})),
        filter_like: v.optional(v.object({})),
        filter_lt: v.optional(v.object({})),
        filter_lteq: v.optional(v.object({})),
        ids: v.optional(v.string()),
        'q[username]': v.optional(v.string()),
        'q[email]': v.optional(v.string()),
        'q[notes]': v.optional(v.string()),
        'q[admin]': v.optional(v.string()),
        'q[allowed_ips]': v.optional(v.string()),
        'q[password_validity_days]': v.optional(v.string()),
        'q[ssl_required]': v.optional(v.string()),
        search: v.optional(v.string()),
      }),
    )
    .output(v.array(UserEntitySchema)),
  postUsers: oc
    .route({
      method: 'POST',
      path: '/users',
      tags: ['users'],
      summary: 'Create User',
      description: 'Create User',
      successStatus: 201,
      successDescription: 'The Users object.',
    })
    .output(UserEntitySchema),
  getUsersId: oc
    .route({
      method: 'GET',
      path: '/users/{id}',
      tags: ['users'],
      summary: 'Show User',
      description: 'Show User',
      successDescription: 'The Users object.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(UserEntitySchema),
  deleteUsersId: oc
    .route({
      method: 'DELETE',
      path: '/users/{id}',
      tags: ['users'],
      summary: 'Delete User',
      description: 'Delete User',
      successStatus: 204,
      successDescription: 'No body.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
  patchUsersId: oc
    .route({
      method: 'PATCH',
      path: '/users/{id}',
      tags: ['users'],
      summary: 'Update User',
      description: 'Update User',
      successDescription: 'The Users object.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(UserEntitySchema),
  postUsersId2faReset: oc
    .route({
      method: 'POST',
      path: '/users/{id}/2fa/reset',
      tags: ['users'],
      summary:
        'Trigger 2FA Reset process for user who has lost access to their existing 2FA methods.',
      description:
        'Trigger 2FA Reset process for user who has lost access to their existing 2FA methods.',
      successStatus: 204,
      successDescription: 'No body.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
  postUsersIdResendWelcomeEmail: oc
    .route({
      method: 'POST',
      path: '/users/{id}/resend_welcome_email',
      tags: ['users'],
      summary: 'Resend user welcome email',
      description: 'Resend user welcome email',
      successStatus: 204,
      successDescription: 'No body.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
  postUsersIdUnlock: oc
    .route({
      method: 'POST',
      path: '/users/{id}/unlock',
      tags: ['users'],
      summary: 'Unlock user who has been locked out due to failed logins.',
      description: 'Unlock user who has been locked out due to failed logins.',
      successStatus: 204,
      successDescription: 'No body.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
  getUsersUserIdApiKeys: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/api_keys',
      tags: ['users'],
      summary: 'List Api Keys',
      description: 'List Api Keys',
      successDescription: 'A list of ApiKeys objects.',
    })
    .input(
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        sort_by: v.optional(v.object({})),
        filter: v.optional(v.object({})),
        filter_gt: v.optional(v.object({})),
        filter_gteq: v.optional(v.object({})),
        filter_like: v.optional(v.object({})),
        filter_lt: v.optional(v.object({})),
        filter_lteq: v.optional(v.object({})),
      }),
    )
    .output(v.array(ApiKeyEntitySchema)),
  postUsersUserIdApiKeys: oc
    .route({
      method: 'POST',
      path: '/users/{user_id}/api_keys',
      tags: ['users'],
      summary: 'Create Api Key',
      description: 'Create Api Key',
      successStatus: 201,
      successDescription: 'The ApiKeys object.',
    })
    .input(
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(ApiKeyEntitySchema),
  getUsersUserIdCipherUses: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/cipher_uses',
      tags: ['users'],
      summary: 'List User Cipher Uses',
      description: 'List User Cipher Uses',
      successDescription: 'A list of UserCipherUses objects.',
    })
    .input(
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(v.array(UserCipherUseEntitySchema)),
  getUsersUserIdGroups: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/groups',
      tags: ['users'],
      summary: 'List Group Users',
      description: 'List Group Users',
      successDescription: 'A list of GroupUsers objects.',
    })
    .input(
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        group_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(v.array(GroupUserEntitySchema)),
  getUsersUserIdPermissions: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/permissions',
      tags: ['users'],
      summary: 'List Permissions',
      description: 'List Permissions',
      successDescription: 'A list of Permissions objects.',
    })
    .input(
      v.object({
        user_id: v.string(),
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        sort_by: v.optional(v.object({})),
        filter: v.optional(v.object({})),
        filter_gt: v.optional(v.object({})),
        filter_gteq: v.optional(v.object({})),
        filter_like: v.optional(v.object({})),
        filter_lt: v.optional(v.object({})),
        filter_lteq: v.optional(v.object({})),
        path: v.optional(v.string()),
        group_id: v.optional(v.string()),
        include_groups: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(PermissionEntitySchema)),
  getUsersUserIdPublicKeys: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/public_keys',
      tags: ['users'],
      summary: 'List Public Keys',
      description: 'List Public Keys',
      successDescription: 'A list of PublicKeys objects.',
    })
    .input(
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        cursor: v.optional(v.string()),
        per_page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(v.array(PublicKeyEntitySchema)),
  postUsersUserIdPublicKeys: oc
    .route({
      method: 'POST',
      path: '/users/{user_id}/public_keys',
      tags: ['users'],
      summary: 'Create Public Key',
      description: 'Create Public Key',
      successStatus: 201,
      successDescription: 'The PublicKeys object.',
    })
    .input(
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(PublicKeyEntitySchema),
  postWebhookTests: oc
    .route({
      method: 'POST',
      path: '/webhook_tests',
      tags: ['webhook_tests'],
      summary: 'Create Webhook Test',
      description: 'Create Webhook Test',
      successStatus: 201,
      successDescription: 'The WebhookTests object.',
    })
    .output(WebhookTestEntitySchema),
}
